import { db } from './db.js?v=20261203-authflow2';

// Bump da chave para não reutilizar logins anônimos da versão anterior do site.
const LS_KEY = 'pdv-interativo:v2';

const vazio = () => ({ aluno: null, progresso: {}, atividades: {}, pendentes: [], duvidas: [] });

let state = carregar();
const ouvintes = new Set();

function carregar() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return vazio();
    const s = JSON.parse(raw);
    return { ...vazio(), ...s };
  } catch (_) {
    return vazio();
  }
}

function persistir() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (_) {}
  ouvintes.forEach((fn) => fn(state));
}

export function assinar(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
export function getState() { return state; }
export function getAluno() { return state.aluno; }

export async function entrar(codigo, nome) {
  const [aluno] = await db.entrar(codigo.trim(), nome.trim());
  if (!aluno) throw new Error('Não foi possível entrar.');
  const cursos = await db.alunoCursos(aluno.token);
  // Cada token representa um aluno; não reaproveite avanço local de outra sessão.
  if (state.aluno?.token !== aluno.token) {
    state.progresso = {};
    state.atividades = {};
    state.pendentes = [];
    state.duvidas = [];
  }
  state.aluno = { nome: aluno.nome, turma: aluno.turma, token: aluno.token, codigo: codigo.trim().toUpperCase(), cursos: cursos || [] };
  persistir();
  // Tudo o que foi marcado antes do acesso (ou em "só olhar") sobe agora.
  Object.entries(state.progresso).forEach(([item, status]) => state.pendentes.push({ item, status }));
  await sincronizarPendentes();
  try {
    const remoto = await db.meuProgresso(aluno.token);
    (remoto || []).forEach((r) => {
      if (!state.progresso[r.item]) state.progresso[r.item] = r.status;
    });
    persistir();
  } catch (_) {}
  // Atividades feitas antes do acesso também sobem.
  for (const [id, a] of Object.entries(state.atividades)) {
    if (a.enviado) continue;
    try {
      await db.salvarAtividade(aluno.token, id, a.acertos, a.total, null);
      a.enviado = true;
    } catch (_) {}
  }
  persistir();
  return state.aluno;
}

export function sair() {
  state.aluno = null;
  state.progresso = {};
  state.atividades = {};
  state.pendentes = [];
  state.duvidas = [];
  persistir();
}

export function statusDe(item) { return state.progresso[item] || null; }

export function marcar(item, status) {
  if (state.progresso[item] === status) return;
  state.progresso[item] = status;
  persistir();
  enviar(item, status);
}

async function enviar(item, status) {
  const token = state.aluno?.token;
  if (!token) {
    state.pendentes.push({ item, status });
    persistir();
    return;
  }
  try {
    await db.salvarProgresso(token, item, status);
  } catch (_) {
    state.pendentes.push({ item, status });
    persistir();
  }
}

async function sincronizarPendentes() {
  if (!state.aluno) return;
  const fila = [...state.pendentes];
  state.pendentes = [];
  for (const p of fila) {
    try { await db.salvarProgresso(state.aluno.token, p.item, p.status); }
    catch (_) { state.pendentes.push(p); }
  }
  persistir();
}

export async function registrarAtividade(atividade, acertos, total, respostas) {
  state.atividades[atividade] = { acertos, total, quando: Date.now(), enviado: false };
  persistir();
  if (!state.aluno) return;
  try {
    await db.salvarAtividade(state.aluno.token, atividade, acertos, total, respostas);
    state.atividades[atividade].enviado = true;
    persistir();
  } catch (_) {}
}

export async function registrarDuvida(item, sintoma) {
  state.duvidas.push({ item, sintoma, quando: Date.now() });
  persistir();
  if (!state.aluno) return;
  try { await db.registrarDuvida(state.aluno.token, item, sintoma); } catch (_) {}
}

// ---- cálculos de progresso ----
export function itensDoModulo(mod) {
  const itens = [];
  (mod.blocos || []).forEach((b) => (b.passos || []).forEach((p) => itens.push(`${mod.id}.${b.id}.${p.n}`)));
  return itens;
}

export function progressoDoModulo(mod) {
  const itens = itensDoModulo(mod);
  const feitos = itens.filter((i) => state.progresso[i] === 'ok').length;
  return { feitos, total: itens.length, pct: itens.length ? Math.round((feitos / itens.length) * 100) : 0 };
}

export function progressoGeral(modulos) {
  let feitos = 0; let total = 0;
  modulos.forEach((m) => { const p = progressoDoModulo(m); feitos += p.feitos; total += p.total; });
  return { feitos, total, pct: total ? Math.round((feitos / total) * 100) : 0 };
}

export function statusDoBloco(mod, bloco) {
  const st = (bloco.passos || []).map((p) => state.progresso[`${mod.id}.${bloco.id}.${p.n}`]);
  if (st.some((s) => s === 'erro')) return 'erro';
  if (st.some((s) => s === 'travou')) return 'travou';
  if (st.length && st.every((s) => s === 'ok')) return 'ok';
  return null;
}
