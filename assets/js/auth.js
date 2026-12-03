import { db } from './db.js?v=20261203-authflow2';

const KEY = 'pdv-professor:v1';

export function getProfessor() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); }
  catch (_) { return null; }
}

export function setProfessor(professor) {
  if (professor) localStorage.setItem(KEY, JSON.stringify(professor));
  else localStorage.removeItem(KEY);
}

export async function loginProfessor(email, senha) {
  const [p] = await db.professorLogin(email.trim(), senha);
  if (!p?.token) throw new Error('CREDENCIAIS_INVALIDAS');
  const sessao = { token: p.token, nome: p.nome, email: p.email, conectado_em: Date.now() };
  setProfessor(sessao);
  return sessao;
}

export async function logoutProfessor() {
  const p = getProfessor();
  if (p?.token) {
    try { await db.professorLogout(p.token); } catch (_) {}
  }
  setProfessor(null);
}
