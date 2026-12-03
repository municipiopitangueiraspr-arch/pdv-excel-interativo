import { modulos, getModulo } from '../../data/modulos.js';
import { esc, toast, abrirModal, fecharModal, iniciais } from './ui.js';
import { initAtividades } from './activities.js';
import {
  home, entrada, moduloPage, duvidas, renderResultados, glossarioPage,
  professor, renderPainel, naoEncontrado,
} from './pages.js';
import {
  getAluno, entrar, sair, marcar, assinar, progressoGeral, statusDe, registrarDuvida,
} from './state.js';
import { db } from './db.js';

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
  if (p[0] === 'entrar') return { nome: 'entrada' };
  return { nome: '404' };
}

function render() {
  const r = parseRota();
  let html = '';
  if (r.nome === 'home') html = home();
  else if (r.nome === 'entrada') html = entrada();
  else if (r.nome === 'modulo') html = moduloPage(r.id);
  else if (r.nome === 'duvidas') html = duvidas();
  else if (r.nome === 'glossario') html = glossarioPage();
  else if (r.nome === 'professor') html = professor();
  else html = naoEncontrado();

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
}

/* ---------------- topbar ---------------- */
function atualizarTopbar() {
  const aluno = getAluno();
  const chip = document.getElementById('progress-chip');
  const stChip = document.getElementById('student-chip');
  const geral = progressoGeral(modulos);
  const circ = 2 * Math.PI * 15;

  chip.hidden = false;
  document.getElementById('progress-txt').textContent = `${geral.pct}%`;
  const fill = document.getElementById('ring-fill');
  fill.setAttribute('stroke-dasharray', circ.toFixed(1));
  fill.setAttribute('stroke-dashoffset', (circ * (1 - geral.pct / 100)).toFixed(1));

  if (aluno) {
    stChip.hidden = false;
    stChip.innerHTML = `<span class="avatar">${esc(iniciais(aluno.nome))}</span><span>${esc(aluno.nome.split(' ')[0])}</span>`;
  } else {
    stChip.hidden = true;
  }

  document.querySelectorAll('.topnav a').forEach((a) => a.classList.remove('active'));
  const rota = parseRota().nome;
  const mapa = { home: 'home', modulo: 'home', duvidas: 'duvidas', glossario: 'glossario', professor: 'professor' };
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
        toast('Pronto. Seu avanço vai ser salvo.');
        location.hash = '#/m/m1';
      } catch (ex) {
        erro.textContent = /TURMA/.test(ex.message) ? 'Código de turma não encontrado. Confira com o professor.'
          : /NOME/.test(ex.message) ? 'Digite pelo menos o primeiro nome.'
          : 'Não consegui conectar agora. Verifique a internet e tente de novo.';
        erro.classList.add('show');
      }
    });
  }

  document.getElementById('sem-registro')?.addEventListener('click', (e) => {
    e.preventDefault();
    toast('Você pode navegar livremente. O progresso só é salvo ao entrar na turma.');
    location.hash = '#/m/m1';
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

  // painel do professor
  const formPainel = document.getElementById('form-painel');
  if (formPainel) {
    formPainel.addEventListener('submit', async (e) => {
      e.preventDefault();
      const codigo = document.getElementById('p-codigo').value.trim();
      const senha = document.getElementById('p-senha').value;
      const erro = document.getElementById('erro-painel');
      const out = document.getElementById('painel');
      erro.classList.remove('show');
      out.innerHTML = '<p class="muted">Carregando…</p>';
      try {
        const [alunos, travas] = await Promise.all([db.painelAlunos(codigo, senha), db.painelTravas(codigo, senha)]);
        out.innerHTML = renderPainel(alunos || [], travas || [], codigo.toUpperCase());
      } catch (ex) {
        out.innerHTML = '';
        erro.textContent = /SENHA/.test(ex.message) ? 'Senha incorreta.'
          : /TURMA/.test(ex.message) ? 'Turma não encontrada.'
          : 'Não consegui carregar o painel. Tente de novo.';
        erro.classList.add('show');
      }
    });
  }

  // scroll spy do sumário
  if (rota?.nome === 'modulo') {
    const blocos = [...app.querySelectorAll('.bloco')];
    const links = [...app.querySelectorAll('[data-bloco-link]')];
    if ('IntersectionObserver' in window && blocos.length) {
      const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (en.temAlvoVisivel()) {
            links.forEach((l) => l.classList.toggle('active', l.dataset.blocoLink === en.target.id));
          }
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      blocos.forEach((b) => obs.observe(b));
    }
  }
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
