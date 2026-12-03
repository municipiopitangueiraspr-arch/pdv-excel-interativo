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
  professorLogin: (email, senha) => rpc('fn_professor_login', { p_email: email, p_senha: senha }),
  professorLogout: (token) => rpc('fn_professor_logout', { p_token: token }),
  professorCursos: (token) => rpc('fn_professor_cursos', { p_token: token }),
  professorTurmas: (token) => rpc('fn_professor_turmas', { p_token: token }),
  salvarTurma: (token, turmaId, nome, ativa, cursoIds) => rpc('fn_professor_salvar_turma', {
    p_token: token, p_turma_id: turmaId || null, p_nome: nome, p_ativa: ativa, p_curso_ids: cursoIds,
  }),
  professorAlunos: (token, turmaId) => rpc('fn_professor_alunos', { p_token: token, p_turma_id: turmaId }),
  salvarAluno: (token, alunoId, turmaId, nome, ativo) => rpc('fn_professor_salvar_aluno', {
    p_token: token, p_aluno_id: alunoId || null, p_turma_id: turmaId, p_nome: nome, p_ativo: ativo,
  }),
  alunoCursos: (token) => rpc('fn_aluno_cursos', { p_token: token }),
  painelAlunos: (token, codigo) => rpc('fn_painel_alunos', { p_token: token, p_codigo: codigo }),
  painelTravas: (token, codigo) => rpc('fn_painel_travas', { p_token: token, p_codigo: codigo }),
};
