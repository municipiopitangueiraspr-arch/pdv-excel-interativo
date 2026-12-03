// Cliente mínimo para as funções RPC do Supabase (sem bibliotecas externas).
export const SUPABASE_URL = 'https://zayqwhytiswaxklkilto.supabase.co';
const KEY = 'sb_publishable_tJ4sbw99KYGyqxcu6YHT0Q_g0EldrC0';

async function rpc(fn, params = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify(params),
  });
  const text = await res.text();
  if (!res.ok) {
    let msg = text;
    try { msg = JSON.parse(text).message || text; } catch (_) {}
    const err = new Error(msg);
    err.code = (() => { try { return JSON.parse(text).code; } catch (_) { return null; } })();
    throw err;
  }
  return text ? JSON.parse(text) : null;
}

export const db = {
  entrar: (codigo, nome) => rpc('fn_entrar', { p_codigo: codigo, p_nome: nome }),
  salvarProgresso: (token, item, status) => rpc('fn_salvar_progresso', { p_token: token, p_item: item, p_status: status }),
  salvarAtividade: (token, atividade, acertos, total, respostas) =>
    rpc('fn_salvar_atividade', { p_token: token, p_atividade: atividade, p_acertos: acertos, p_total: total, p_respostas: respostas }),
  registrarDuvida: (token, item, sintoma) => rpc('fn_registrar_duvida', { p_token: token, p_item: item, p_sintoma: sintoma }),
  meuProgresso: (token) => rpc('fn_meu_progresso', { p_token: token }),
  painelAlunos: (codigo, senha) => rpc('fn_painel_alunos', { p_codigo: codigo, p_senha: senha }),
  painelTravas: (codigo, senha) => rpc('fn_painel_travas', { p_codigo: codigo, p_senha: senha }),
};
