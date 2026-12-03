import { modulos, getModulo } from '../../data/modulos.js?v=20261203-authflow2';
import { esc, toast, abrirModal, fecharModal, iniciais } from './ui.js?v=20261203-authflow2';
import { initAtividades } from './activities.js?v=20261203-authflow2';
import {
  home, entrada, loginAluno, loginProfessor, moduloPage, duvidas, renderResultados, glossarioPage,
  professor, renderGestao, renderPainel, naoEncontrado,
} from './pages.js?v=20261203-authflow2';
import {
  getAluno, entrar, sair, marcar, assinar, progressoGeral, statusDe, registrarDuvida,
} from './state.js?v=20261203-authflow2';
import { db } from './db.js?v=20261203-authflow2';
import { getProfessor, loginProfessor as autenticarProfessor, logoutProfessor } from './auth.js?v=20261203-authflow2';

const app = document.getElementById('app');

/* ---------------- roteador ---------------- */
function parseRota() {
  const h = location.hash.replace(/^#/, '');
  const p = h.split('/').filter(Boolean);
  if (!p.length) return { nome: 'home' };
  if (p[0] === 'm' && p[1]) return { nome: 'modulo', id: p[1], bloco: p[2] === 'b' ? p[3] : null };
  if (p[0] === 'duvidas') return { nome: 'duvidas' };
  if (p[0] === 'glossario') return { nome: 'glossario' };
  if (p[0] === 'professor') return { nome: 'professor' };
  if (p[0] === 'entrar' || p[0] === 'login') {
    if (p[1] === 'aluno') return { nome: 'loginAluno' };
    if (p[1] === 'professor') return { nome: 'loginProfessor' };
    return { nome: 'entrada' };
  }
  return { nome: '404' };
}

function render() {
  const r = parseRota();
  const aluno = getAluno();
  const professorLogado = getProfessor();
  let html = '';
  if (r.nome === 'home') html = professorLogado ? professor() : aluno ? home() : entrada();
  else if (r.nome === 'entrada') html = entrada();
  else if (r.nome === 'loginAluno') html = loginAluno();
  else if (r.nome === 'loginProfessor') html = loginProfessor();
  else if (r.nome === 'modulo') html = moduloPage(r.id);
  else if (r.nome === 'duvidas') html = duvidas();
  else if (r.nome === 'glossario') html = glossarioPage();
  else if (r.nome === 'professor') html = professorLogado ? professor() : loginProfessor();
  else html = naoEncontrado();

  if (!aluno && !professorLogado && !['home', 'entrada', 'loginAluno', 'loginProfessor', 'professor'].includes(r.nome)) html = entrada();

  app.innerHTML = html;
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  ligarEventos(r);
  atualizarTopbar();

  if (r.nome === 'modulo') {
    const mod = getModulo(r.id);
    if (mod) initAtividades(app, mod.atividadesTela || []);
    if (r.bloco) {
      const alvo = document.getElementById(r.bloco);
      if (alvo) setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }
  if (r.nome === 'duvidas') {
    document.getElementById('resultados').innerHTML = renderResultados('');
  }
  if (r.nome === 'professor' && professorLogado) carregarGestao();
}

/* ---------------- topbar ---------------- */
function atualizarTopbar() {
  const aluno = getAluno();
  const prof = getProfessor();
  const chip = document.getElementById('progress-chip');
  const stChip = document.getElementById('student-chip');
  const geral = progressoGeral(modulos);
  const circ = 2 * Math.PI * 15;

  chip.hidden = !aluno;
  document.getElementById('progress-txt').textContent = `${geral.pct}%`;
  const fill = document.getElementById('ring-fill');
  fill.setAttribute('stroke-dasharray', circ.toFixed(1));
  fill.setAttribute('stroke-dashoffset', (circ * (1 - geral.pct / 100)).toFixed(1));

  if (prof) {
    stChip.hidden = false;
    stChip.innerHTML = `<span class="avatar">P</span><span>${esc(prof.nome || prof.email)}</span>`;
  } else if (aluno) {
    stChip.hidden = false;
    stChip.innerHTML = `<span class="avatar">${esc(iniciais(aluno.nome))}</span><span>${esc(aluno.nome.split(' ')[0])}</span>`;
  } else {
    stChip.hidden = true;
  }

  document.querySelectorAll('.topnav a').forEach((a) => a.classList.remove('active'));
  const rota = parseRota().nome;
  const mapa = { home: prof ? 'professor' : 'home', modulo: 'home', duvidas: 'duvidas', glossario: 'glossario', professor: 'professor' };
  const alvo = document.querySelector(`.topnav a[data-nav="${mapa[rota] || 'home'}"]`);
  if (alvo) alvo.classList.add('active');
}

/* ---------------- eventos ---------------- */
function ligarEventos(rota) {
  // botões de status dos passos
  app.querySelectorAll('[data-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const passo = btn.closest('.passo');
      const item = passo.dataset.item;
      const status = btn.dataset.status;
      marcar(item, status);

      passo.querySelectorAll('[data-status]').forEach((b) => {
        b.classList.toggle('on-ok', b.dataset.status === 'ok' && status === 'ok');
        b.classList.toggle('on-travou', b.dataset.status === 'travou' && status === 'travou');
        b.classList.toggle('on-erro', b.dataset.status === 'erro' && status === 'erro');
      });
      passo.classList.toggle('done', status === 'ok');
      passo.querySelector('.passo-num').textContent = status === 'ok' ? '✓' : item.split('.').pop();

      const diag = passo.querySelector('.diag');
      if (diag) {
        diag.hidden = status === 'ok';
        if (status !== 'ok') {
          const aberto = diag.querySelector('details');
          if (aberto) aberto.open = true;
          setTimeout(() => diag.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
        }
      }
      atualizarSumario();
      atualizarTopbar();
      if (status === 'ok') toast('Passo concluído.');
      else toast('Diagnóstico aberto logo abaixo do passo.');
    });
  });

  // enviar dúvida
  app.querySelectorAll('[data-enviar-duvida]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const item = btn.dataset.enviarDuvida;
      const ta = app.querySelector(`[data-duvida="${item}"]`);
      const txt = (ta?.value || '').trim();
      if (txt.length < 5) { toast('Escreva uma frase contando o que aparece.'); ta?.focus(); return; }
      await registrarDuvida(item, txt);
      ta.value = '';
      btn.textContent = 'Enviado';
      toast(getAluno() ? 'Dúvida registrada. O professor vê no painel.' : 'Dúvida registrada nesta sessão (sem turma).');
      setTimeout(() => { btn.textContent = 'Enviar para o professor'; }, 2200);
    });
  });

  // checkpoints
  app.querySelectorAll('[data-check]').forEach((cb) => {
    cb.addEventListener('change', () => {
      marcar(cb.dataset.check, cb.checked ? 'ok' : null);
      cb.closest('li')?.classList.toggle('feito', cb.checked);
      atualizarTopbar();
    });
  });

  // formulário de entrada
  const formEntrar = document.getElementById('form-entrar');
  if (formEntrar) {
    formEntrar.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = document.getElementById('in-nome').value;
      const codigo = document.getElementById('in-codigo').value;
      const erro = document.getElementById('erro-entrada');
      erro.classList.remove('show');
      try {
        await entrar(codigo, nome);
        await logoutProfessor();
        toast('Pronto. Seu avanço vai ser salvo.');
        location.hash = '#/m/m1';
      } catch (ex) {
        erro.textContent = /ALUNO_NAO_CADASTRADO/.test(ex.message) ? 'Esse nome não está cadastrado como aluno ativo nesta turma. Confira a grafia com o professor.'
          : /TURMA_INATIVA/.test(ex.message) ? 'Esta turma está inativa. Fale com o professor.'
          : /CURSO_NAO_VINCULADO/.test(ex.message) ? 'Sua turma ainda não tem um curso ativo vinculado. Fale com o professor.'
          : /TURMA/.test(ex.message) ? 'Código de turma não encontrado. Confira com o professor.'
          : /NOME/.test(ex.message) ? 'Digite o nome cadastrado pelo professor.'
          : 'Não consegui conectar agora. Verifique a internet e tente de novo.';
        erro.classList.add('show');
      }
    });
  }

  document.getElementById('form-prof-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const erro = document.getElementById('erro-prof-login');
    erro.classList.remove('show');
    try {
      await autenticarProfessor(document.getElementById('prof-email').value, document.getElementById('prof-senha').value);
      sair();
      location.hash = '#/professor';
    } catch (ex) {
      erro.textContent = /CREDENCIAIS|INVALIDAS/.test(ex.message) ? 'E-mail ou senha incorretos.' : 'Não consegui validar o acesso. Tente novamente.';
      erro.classList.add('show');
    }
  });

  document.getElementById('btn-entrar')?.addEventListener('click', () => { location.hash = '#/entrar'; });

  // busca de dúvidas
  const busca = document.getElementById('busca');
  if (busca) {
    const alvo = document.getElementById('resultados');
    const atualizar = () => { alvo.innerHTML = renderResultados(busca.value); };
    busca.addEventListener('input', atualizar);
    document.querySelectorAll('[data-chip]').forEach((c) => c.addEventListener('click', () => {
      busca.value = c.dataset.chip;
      atualizar();
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    if (rota?.nome === 'duvidas') setTimeout(() => busca.focus(), 100);
  }

  // glossário
  const bg = document.getElementById('busca-gloss');
  if (bg) {
    bg.addEventListener('input', () => {
      const t = bg.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      document.querySelectorAll('.gloss-item').forEach((el) => {
        el.style.display = el.dataset.termo.includes(t) ? '' : 'none';
      });
    });
  }

  // scroll spy do sumário
  if (rota?.nome === 'modulo') {
    const blocos = [...app.querySelectorAll('.bloco')];
    const links = [...app.querySelectorAll('[data-bloco-link]')];
    if ('IntersectionObserver' in window && blocos.length) {
      const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((l) => l.classList.toggle('active', l.dataset.blocoLink === en.target.id));
          }
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      blocos.forEach((b) => obs.observe(b));
    }
  }
}

async function carregarGestao(turmaId = '') {
  const root = document.getElementById('gestao-root');
  const prof = getProfessor();
  if (!root || !prof?.token) return;
  root.innerHTML = '<p class="muted">Carregando a gestão…</p>';
  try {
    const [cursos, turmas] = await Promise.all([db.professorCursos(prof.token), db.professorTurmas(prof.token)]);
    const selecionada = turmaId || document.getElementById('aluno-turma')?.value || turmas.find((t) => t.ativa)?.turma_id || '';
    const alunos = selecionada ? await db.professorAlunos(prof.token, selecionada) : [];
    root.innerHTML = renderGestao(cursos || [], turmas || [], alunos || [], selecionada);
    ligarEventosGestao(cursos || [], turmas || [], alunos || []);
  } catch (err) {
    if (/SESSAO|TOKEN|EXPIRADA/i.test(err.message)) {
      await logoutProfessor();
      location.hash = '#/entrar/professor';
      return;
    }
    root.innerHTML = `<div class="atividade"><strong>Não foi possível carregar a gestão.</strong><p class="small muted">${esc(err.message || 'Tente novamente.')}</p><button class="btn btn-primary" id="tentar-gestao">Tentar novamente</button></div>`;
    document.getElementById('tentar-gestao')?.addEventListener('click', () => carregarGestao(turmaId));
  }
}

function ligarEventosGestao(cursos, turmas, alunos) {
  const token = getProfessor()?.token;
  if (!token) return;
  document.getElementById('btn-prof-sair')?.addEventListener('click', async () => {
    await logoutProfessor();
    sair();
    location.hash = '#/entrar';
  });
  const limpaTurma = () => {
    document.getElementById('turma-form')?.reset();
    document.getElementById('turma-id').value = '';
    document.getElementById('turma-ativa').checked = true;
    document.getElementById('salvar-turma').textContent = 'Criar turma e gerar código';
  };
  const limpaAluno = () => {
    document.getElementById('aluno-form')?.reset();
    document.getElementById('aluno-id').value = '';
    document.getElementById('aluno-ativo').checked = true;
    document.getElementById('salvar-aluno').textContent = 'Cadastrar aluno';
  };
  document.getElementById('limpar-turma')?.addEventListener('click', limpaTurma);
  document.getElementById('limpar-aluno')?.addEventListener('click', limpaAluno);

  document.getElementById('turma-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('salvar-turma');
    btn.disabled = true;
    try {
      const id = document.getElementById('turma-id').value || null;
      const nome = document.getElementById('turma-nome').value.trim();
      const ativa = document.getElementById('turma-ativa').checked;
      const ids = [...document.querySelectorAll('.turma-curso-check:checked')].map((el) => el.value);
      const pdv = cursos.find((c) => c.slug === 'pdv-excel');
      if (pdv && !ids.includes(String(pdv.curso_id))) throw new Error('Mantenha o curso PDV vinculado à turma para habilitar o acesso ao curso.');
      const resultado = await db.salvarTurma(token, id, nome, ativa, ids);
      const turma = Array.isArray(resultado) ? resultado[0] : resultado;
      await carregarGestao(turma?.turma_id || '');
      if (!id && turma?.codigo) abrirModal(`<h3>Turma criada</h3><p class="small muted">Compartilhe este código somente com os alunos cadastrados nesta turma.</p><p class="codigo-grande"><code>${esc(turma.codigo)}</code></p><div class="row"><button class="btn btn-primary" id="copiar-codigo">Copiar código</button><button class="btn btn-ghost" id="fechar-codigo">Fechar</button></div>`);
      document.getElementById('copiar-codigo')?.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(turma.codigo); toast('Código copiado.'); } catch (_) { toast(`Código: ${turma.codigo}`); }
      });
      document.getElementById('fechar-codigo')?.addEventListener('click', fecharModal);
      toast(id ? 'Turma atualizada.' : 'Turma criada.');
    } catch (err) {
      toast(`Não foi possível salvar a turma: ${err.message}`);
    } finally { btn.disabled = false; }
  });

  document.querySelectorAll('[data-edit-turma]').forEach((btn) => btn.addEventListener('click', () => {
    const t = turmas.find((x) => x.turma_id === btn.dataset.editTurma);
    if (!t) return;
    document.getElementById('turma-id').value = t.turma_id;
    document.getElementById('turma-nome').value = t.turma_nome;
    document.getElementById('turma-ativa').checked = !!t.ativa;
    document.querySelectorAll('.turma-curso-check').forEach((el) => {
      const curso = cursos.find((c) => String(c.curso_id) === el.value);
      el.checked = (t.cursos || '').split(', ').includes(curso?.titulo || '');
    });
    document.getElementById('salvar-turma').textContent = 'Salvar alterações';
    document.getElementById('sec-turmas').scrollIntoView({ behavior: 'smooth' });
  }));

  document.getElementById('aluno-turma')?.addEventListener('change', (e) => carregarGestao(e.target.value));
  document.getElementById('aluno-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const turma = document.getElementById('aluno-turma').value;
    const btn = document.getElementById('salvar-aluno');
    if (!turma) { toast('Selecione uma turma ativa primeiro.'); return; }
    btn.disabled = true;
    try {
      await db.salvarAluno(token, document.getElementById('aluno-id').value || null, turma,
        document.getElementById('aluno-nome').value.trim(), document.getElementById('aluno-ativo').checked);
      toast('Cadastro do aluno salvo.');
      await carregarGestao(turma);
    } catch (err) { toast(`Não foi possível salvar o aluno: ${err.message}`); }
    finally { btn.disabled = false; }
  });
  document.querySelectorAll('[data-edit-aluno]').forEach((btn) => btn.addEventListener('click', () => {
    const a = alunos.find((x) => x.aluno_id === btn.dataset.editAluno);
    if (!a) return;
    document.getElementById('aluno-id').value = a.aluno_id;
    document.getElementById('aluno-nome').value = a.aluno_nome;
    document.getElementById('aluno-ativo').checked = !!a.ativo;
    document.getElementById('salvar-aluno').textContent = 'Salvar alterações';
    document.getElementById('sec-alunos').scrollIntoView({ behavior: 'smooth' });
  }));
  document.querySelectorAll('[data-toggle-aluno]').forEach((btn) => btn.addEventListener('click', async () => {
    const a = alunos.find((x) => x.aluno_id === btn.dataset.toggleAluno);
    if (!a) return;
    try {
      await db.salvarAluno(token, a.aluno_id, document.getElementById('aluno-turma').value, a.aluno_nome, btn.dataset.ativo !== 'true');
      await carregarGestao(document.getElementById('aluno-turma').value);
    } catch (err) { toast(`Não foi possível alterar o aluno: ${err.message}`); }
  }));
  document.querySelectorAll('[data-ver-turma]').forEach((btn) => btn.addEventListener('click', () => {
    const sel = document.getElementById('aluno-turma');
    sel.value = btn.dataset.verTurma;
    carregarGestao(sel.value).then(() => document.getElementById('sec-alunos')?.scrollIntoView({ behavior: 'smooth' }));
  }));
  document.querySelectorAll('[data-ver-progresso]').forEach((btn) => btn.addEventListener('click', async () => {
    const sec = document.getElementById('progresso-turma');
    const out = document.getElementById('painel');
    sec.hidden = false;
    out.innerHTML = '<p class="muted">Carregando progresso…</p>';
    sec.scrollIntoView({ behavior: 'smooth' });
    try {
      const [dados, travas] = await Promise.all([db.painelAlunos(token, btn.dataset.verProgresso), db.painelTravas(token, btn.dataset.verProgresso)]);
      out.innerHTML = renderPainel(dados || [], travas || [], btn.dataset.verProgresso);
    } catch (err) { out.innerHTML = `<p class="erro-inline show">Não foi possível carregar o progresso: ${esc(err.message)}</p>`; }
  }));
}

function atualizarSumario() {
  document.querySelectorAll('[data-bloco]').forEach((blocoEl) => {
    const link = document.querySelector(`[data-bloco-link="${blocoEl.dataset.bloco}"]`);
    if (!link) return;
    const pontos = [...blocoEl.querySelectorAll('.passo')].map((p) => statusDe(p.dataset.item));
    const st = link.querySelector('.st');
    st.className = 'st';
    if (pontos.some((s) => s === 'erro')) st.classList.add('erro');
    else if (pontos.some((s) => s === 'travou')) st.classList.add('travou');
    else if (pontos.length && pontos.every((s) => s === 'ok')) st.classList.add('ok');
  });
}

/* ---------------- global ---------------- */
document.getElementById('student-chip')?.addEventListener('click', () => {
  const prof = getProfessor();
  if (prof) {
    abrirModal(`<h3>${esc(prof.nome || 'Professor')}</h3><p class="small muted">${esc(prof.email || '')}</p><div class="row" style="margin-top:16px"><button class="btn btn-ghost" id="fechar-perfil">Fechar</button><button class="btn btn-primary" id="btn-sair-prof">Sair</button></div>`);
    document.getElementById('fechar-perfil').onclick = fecharModal;
    document.getElementById('btn-sair-prof').onclick = async () => { await logoutProfessor(); sair(); fecharModal(); location.hash = '#/entrar'; };
    return;
  }
  const a = getAluno();
  if (!a) return;
  abrirModal(`<h3>${esc(a.nome)}</h3>
    <p class="muted small">Turma ${esc(a.turma)} · código ${esc(a.codigo)}</p>
    <p class="small">O progresso é salvo com o seu nome. Se outra pessoa usar este navegador, use "Trocar de aluno".</p>
    <div style="display:flex;gap:10px;margin-top:16px">
      <a class="btn btn-ghost" href="#/" onclick="document.getElementById('modal').hidden=true;document.getElementById('overlay').hidden=true">Fechar</a>
      <button class="btn btn-primary" id="btn-sair">Trocar de aluno</button>
    </div>`);
  document.getElementById('btn-sair').onclick = () => {
    sair();
    fecharModal();
    atualizarTopbar();
    location.hash = '#/entrar';
  };
});

document.getElementById('help-btn')?.addEventListener('click', () => {
  abrirModal(`<h3>Estou travado</h3>
    <p class="small muted">Escolha o caminho mais rápido:</p>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">
      <a class="btn btn-soft" href="#/duvidas" onclick="document.getElementById('modal').hidden=true;document.getElementById('overlay').hidden=true">Descrever o sintoma e achar a solução</a>
      <a class="btn btn-ghost" href="#/glossario" onclick="document.getElementById('modal').hidden=true;document.getElementById('overlay').hidden=true">Consultar o significado de um termo</a>
      <a class="btn btn-ghost" href="#/m/m1" onclick="document.getElementById('modal').hidden=true;document.getElementById('overlay').hidden=true">Voltar para o módulo 1</a>
    </div>`);
});

window.addEventListener('hashchange', render);
assinar(() => atualizarTopbar());
render();
