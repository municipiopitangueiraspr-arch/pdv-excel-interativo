// Migra dados antigos de aprendizagem para o modo local, descartando identidade e fila remotas.
const LS_KEY = 'pdv-interativo:v2';

const vazio = () => ({ aluno: null, visitante: false, progresso: {}, atividades: {}, duvidas: [] });

let state = carregar();
const ouvintes = new Set();

function carregar() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return vazio();
    const s = JSON.parse(raw);
    const { aluno, pendentes, ...local } = s;
    return { ...vazio(), ...local, aluno: null, visitante: Boolean(s.visitante || aluno) };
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
export function getVisitante() { return state.visitante; }

export function entrarComoVisitante() {
  state.aluno = null;
  state.visitante = true;
  persistir();
}

export function sair() {
  state.aluno = null;
  state.visitante = false;
  state.progresso = {};
  state.atividades = {};
  state.duvidas = [];
  persistir();
}

export function statusDe(item) { return state.progresso[item] || null; }

export function marcar(item, status) {
  if (state.progresso[item] === status) return;
  state.progresso[item] = status;
  persistir();
}

export async function registrarAtividade(atividade, acertos, total, respostas) {
  state.atividades[atividade] = { acertos, total, respostas, quando: Date.now() };
  persistir();
}

export async function registrarDuvida(item, sintoma) {
  state.duvidas.push({ item, sintoma, quando: Date.now() });
  persistir();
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
