import { modulos, getModulo } from '../../data/modulos.js?v=20261203-authflow2';
import { glossario } from '../../data/glossario.js?v=20261203-authflow2';
import { esc, md, blocoCodigo, toast, abrirModal, fecharModal, iniciais, dataCurta, normaliza } from './ui.js?v=20261203-authflow2';
import { renderAtividade, initAtividades } from './activities.js?v=20261203-authflow2';
import {
  getAluno, getState, progressoDoModulo, progressoGeral, statusDe, statusDoBloco, itensDoModulo,
} from './state.js?v=20261203-authflow2';
import { db } from './db.js?v=20261203-authflow2';

/* =========================================================
   INÍCIO
   ========================================================= */
export function home() {
  const aluno = getAluno();
  const geral = progressoGeral(modulos);
  const proximo = modulos.find((m) => progressoDoModulo(m).pct < 100) || modulos[0];
  const continuar = geral.feitos > 0;

  const cards = modulos.map((m) => {
    const p = progressoDoModulo(m);
    return `<a class="card-mod" href="#/m/${m.id}">
      <div class="card-mod-top">
        <span class="num">MÓDULO ${m.numero}</span>
        <span class="small muted">${esc(m.duracao)}</span>
      </div>
      <h3>${esc(m.titulo)}</h3>
      <p>${esc(m.resumo)}</p>
      <div class="card-mod-foot">
        <div style="flex:1;margin-right:14px">
          <div class="mini-bar"><i style="width:${p.pct}%"></i></div>
          <span class="small muted" style="display:block;margin-top:5px">${p.feitos} de ${p.total} passos</span>
        </div>
        <span class="small" style="color:var(--primary);font-weight:600">${p.pct === 100 ? 'revisar' : p.pct > 0 ? 'continuar' : 'abrir'} →</span>
      </div>
    </a>`;
  }).join('');

  return `
  <section class="hero">
    <div class="wrap">
      <span class="eyebrow">Curso interativo · Excel 2019</span>
      <h1>Construa um sistema de PDV no Excel — sem depender do professor a cada clique.</h1>
      <p class="lead">Cinco módulos que saem da apostila e viram prática guiada: cada passo tem um critério de conferência e, quando algo não sai como o esperado, o diagnóstico daquele passo específico aparece na hora.</p>
      <div class="hero-actions">
        ${aluno
          ? `<a class="btn btn-primary btn-lg" href="#/m/${proximo.id}">${continuar ? 'Continuar de onde parei' : 'Começar o curso'} →</a>`
          : `<a class="btn btn-primary btn-lg" href="#/m/m1">Começar o curso →</a>`}
        <a class="btn btn-ghost btn-lg" href="#/duvidas">Estou travado num passo</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><strong>5</strong><span>módulos · 15 horas</span></div>
        <div class="hero-stat"><strong>${modulos.reduce((a, m) => a + itensDoModulo(m).length, 0)}</strong><span>passos guiados</span></div>
        <div class="hero-stat"><strong>${sintomas().length}</strong><span>diagnósticos de erro</span></div>
        <div class="hero-stat"><strong>${geral.pct}%</strong><span>seu avanço${aluno ? ` · ${esc(aluno.nome.split(' ')[0])}` : ''}</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <div><h2>Os cinco módulos</h2><p>Cada um termina com uma tela funcionando do sistema.</p></div>
      </div>
      <div class="grid-modulos">${cards}</div>
    </div>
  </section>

  <section class="section" style="background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
    <div class="wrap">
      <div class="section-head"><div><h2>Por que este material é diferente da apostila em papel</h2></div></div>
      <div class="porque-grid">
        <div class="porque">
          <div class="ico"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/></svg></div>
          <h4>Diagnóstico no ponto do erro</h4>
          <p>No papel, o quadro de problemas fica no fim do capítulo. Aqui, cada passo tem três botões: consegui, não apareceu, deu erro — e os dois últimos abrem a correção daquele passo.</p>
        </div>
        <div class="porque">
          <div class="ico"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg></div>
          <h4>Checkpoint que trava o avanço</h4>
          <p>O passo só conta como concluído com um critério observável: "a guia Desenvolvedor está na barra?". Sem isso, o aluno pula etapa e o erro aparece três blocos depois.</p>
        </div>
        <div class="porque">
          <div class="ico"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2V17l7 3.8 7-3.8v-3.8l-7 3.8-7-3.8z" fill="currentColor"/></svg></div>
          <h4>Prática na tela e na planilha</h4>
          <p>Atividades de múltipla escolha, ligar colunas, caça ao erro e completar código — e desafios para executar no seu próprio arquivo.</p>
        </div>
        <div class="porque">
          <div class="ico"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" fill="currentColor"/></svg></div>
          <h4>Planilhas e código para baixar</h4>
          <p>Planilha de partida, versão conferida e arquivos .bas prontos para importar. Quem travou não precisa recomeçar do zero.</p>
        </div>
      </div>
    </div>
  </section>`;
}

/* =========================================================
   ENTRADA NA TURMA
   ========================================================= */
export function entrada() {
  return `
  <section class="entrada entrada-perfil">
    <div class="entrada-card">
      <span class="eyebrow">PDV no Excel · acesso</span>
      <h1>Como você vai entrar?</h1>
      <p class="lead">Escolha seu perfil para continuar. O aluno acessa o material diretamente; o professor usa seu e-mail e senha para abrir a gestão.</p>
      <div class="perfil-options">
        <a class="perfil-option" href="#/entrar/aluno"><span class="perfil-icon">A</span><span><strong>Sou aluno</strong><small>Acessar diretamente o material do curso</small></span><span aria-hidden="true">→</span></a>
        <a class="perfil-option" href="#/entrar/professor"><span class="perfil-icon prof">P</span><span><strong>Sou professor</strong><small>Entrar para gerir turmas e alunos</small></span><span aria-hidden="true">→</span></a>
      </div>
      <p class="small muted" style="margin:18px 0 0">O progresso fica salvo neste navegador. Para acompanhar o avanço por aluno no painel, será necessário reativar uma identificação individual.</p>
    </div>
  </section>`;
}

export function loginAluno() {
  return `
  <section class="entrada">
    <div class="entrada-card">
      <a class="small muted" href="#/entrar">← Escolher perfil</a>
      <span class="eyebrow" style="margin-top:18px">Acesso do aluno</span>
      <h1>Entre no curso</h1>
      <p class="lead">Use o nome cadastrado pelo professor e o código da sua turma.</p>
      <form id="form-entrar" novalidate>
        <div class="field">
          <label for="in-nome">Nome do aluno</label>
          <input id="in-nome" name="nome" autocomplete="name" placeholder="Ex.: Ana Souza" required>
        </div>
        <div class="field">
          <label for="in-codigo">Código da turma</label>
          <input id="in-codigo" name="codigo" placeholder="Ex.: PDV2026" autocapitalize="characters" required>
        </div>
        <div class="erro-inline" id="erro-entrada"></div>
        <button class="btn btn-primary" style="width:100%;margin-top:8px" type="submit">Entrar</button>
      </form>
    </div>
  </section>`;
}

export function loginProfessor() {
  return `
  <section class="entrada">
    <div class="entrada-card">
      <a class="small muted" href="#/entrar">← Escolher perfil</a>
      <span class="eyebrow" style="margin-top:18px">Acesso do professor</span>
      <h1>Entrar na gestão</h1>
      <p class="lead">Use seu e-mail e senha para administrar cursos, turmas e alunos.</p>
      <form id="form-prof-login" novalidate>
        <div class="field"><label for="prof-email">E-mail</label><input id="prof-email" type="email" autocomplete="username" placeholder="professor@exemplo.com" required></div>
        <div class="field"><label for="prof-senha">Senha</label><input id="prof-senha" type="password" autocomplete="current-password" required></div>
        <div class="erro-inline" id="erro-prof-login"></div>
        <button class="btn btn-primary" style="width:100%;margin-top:8px" type="submit">Entrar</button>
      </form>
    </div>
  </section>`;
}

/* =========================================================
   MÓDULO
   ========================================================= */
export function moduloPage(id) {
  const mod = getModulo(id);
  if (!mod) return naoEncontrado();
  const p = progressoDoModulo(mod);

  const sumario = mod.blocos.map((b) => {
    const st = statusDoBloco(mod, b);
    return `<li><a href="#/m/${mod.id}/b/${b.id}" data-bloco-link="${b.id}">
      <span class="st ${st || ''}"></span><span>${esc(b.numero)}. ${esc(b.titulo)}</span></a></li>`;
  }).join('');

  const blocos = mod.blocos.map((b) => renderBloco(mod, b)).join('');

  const atividades = (mod.atividadesTela || []).map(renderAtividade).join('');

  const planilha = (mod.atividadesPlanilha || []).map((a) => `
    <div class="atividade">
      <span class="atividade-tag" style="background:var(--primary-soft);color:var(--primary-dark)">Na sua planilha</span>
      <h3>${md(a.titulo)}</h3>
      <div class="enun">${md(a.enunciado)}</div>
      <ul class="req">${(a.requisitos || []).map((r) => `<li>${md(r)}</li>`).join('')}</ul>
      ${a.dica ? `<p class="small muted" style="margin-top:12px">Dica: ${md(a.dica)}</p>` : ''}
    </div>`).join('');

  const downloads = (mod.downloads || []).map((d) => `
    <div class="dl">
      <div class="dl-ico ${esc(d.tipo)}">${esc((d.tipo || 'arq').toUpperCase())}</div>
      <div style="flex:1;min-width:0">
        <h4>${esc(d.nome)}</h4>
        <p>${esc(d.descricao)}</p>
        <a href="${esc(d.arquivo)}" download>Baixar</a>
      </div>
    </div>`).join('');

  const videos = (mod.videos || []).map((v) => {
    const busca = /results\?search_query=/.test(v.url);
    return `
    <a class="video" href="${esc(v.url)}" target="_blank" rel="noopener">
      <span class="play"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
      <div style="flex:1;min-width:0">
        <h4>${esc(v.titulo)}</h4>
        <p>${esc(v.canal)} · ${esc(v.nota)}</p>
        ${busca ? '<p class="small muted">Abre uma busca no YouTube com o tema já escrito: escolha um dos primeiros resultados.</p>' : ''}
      </div>
      <span class="trecho">${esc(v.trecho)}</span>
    </a>`;
  }).join('');

  const desafio = mod.desafio ? `
    <section class="section" id="desafio">
      <div class="desafio">
        <span class="eyebrow">Desafio final</span>
        <h3>${md(mod.desafio.titulo)}</h3>
        <p>${md(mod.desafio.enunciado)}</p>
        <ul class="req">${(mod.desafio.requisitos || []).map((r) => `<li>${md(r)}</li>`).join('')}</ul>
        ${(mod.desafio.criterios || []).length ? `<p class="small muted" style="margin-top:14px"><strong>Critérios de aceite:</strong> ${mod.desafio.criterios.map(md).join(' · ')}</p>` : ''}
      </div>
    </section>` : '';

  const checklist = (mod.checklist || []).map((c, i) => {
    const key = `${mod.id}.check.${i}`;
    const feito = statusDe(key) === 'ok';
    return `<li class="${feito ? 'feito' : ''}"><input type="checkbox" data-check="${key}" ${feito ? 'checked' : ''}><span>${md(c)}</span></li>`;
  }).join('');

  const idx = modulos.findIndex((m) => m.id === mod.id);
  const anterior = modulos[idx - 1];
  const proximo = modulos[idx + 1];

  return `
  <section class="mod-head">
    <div class="wrap">
      <a href="#/" class="small muted voltar" style="text-decoration:none">← Todos os módulos</a>
      <div class="eyebrow" style="margin-top:14px">Módulo ${mod.numero} · ${esc(mod.duracao)}</div>
      <h1>${esc(mod.titulo)}</h1>
      <p class="lead">${esc(mod.resumo)}</p>
      <div class="mod-meta">
        <span><b>Projeto:</b> ${esc(mod.projeto)}</span>
        <span><b>Nível:</b> ${esc(mod.nivel)}</span>
        <span><b>Seu avanço:</b> ${p.feitos}/${p.total} passos</span>
      </div>
      ${(mod.objetivos || []).length ? `<div class="objetivos"><h3>O que você vai conseguir fazer</h3><ul>${mod.objetivos.map((o) => `<li>${md(o)}</li>`).join('')}</ul></div>` : ''}
      ${(mod.antesDeComecar || []).length ? `<p class="small muted" style="margin-top:14px"><strong>Antes de começar:</strong> ${mod.antesDeComecar.map(esc).join(' · ')}</p>` : ''}
    </div>
  </section>

  <div class="wrap">
    <div class="mod-grid">
      <aside class="sumario">
        <h4>Neste módulo</h4>
        <ol>${sumario}</ol>
        <div class="mod-nav">
          ${anterior ? `<a class="btn btn-ghost btn-sm" href="#/m/${anterior.id}">← Módulo ${anterior.numero}</a>` : ''}
          ${proximo ? `<a class="btn btn-soft btn-sm" href="#/m/${proximo.id}">Módulo ${proximo.numero} →</a>` : ''}
        </div>
      </aside>

      <div class="conteudo">
        ${blocos}

        ${atividades ? `<section class="section" id="atividades" style="padding-top:8px">
          <div class="section-head"><div><h2>Atividades na tela</h2><p>Responda sem pressa: o retorno é imediato e explica o porquê.</p></div></div>
          ${atividades}
        </section>` : ''}

        ${planilha ? `<section class="section" id="pratica">
          <div class="section-head"><div><h2>Atividades na sua planilha</h2><p>Para fazer no Excel, no seu arquivo.</p></div></div>
          ${planilha}
        </section>` : ''}

        ${desafio}

        ${downloads ? `<section class="section" id="materiais">
          <div class="section-head"><div><h2>Materiais para baixar</h2><p>Travou? Comece da planilha de partida em vez de recomeçar tudo.</p></div></div>
          <div class="downloads">${downloads}</div>
        </section>` : ''}

        ${videos ? `<section class="section" id="videos">
          <div class="section-head"><div><h2>Vídeos de apoio</h2><p>Opcionais. A apostila interativa continua sendo a referência principal — e cada link abre a busca do tema no YouTube, para você assistir ao vídeo mais recente.</p></div></div>
          <div class="videos">${videos}</div>
        </section>` : ''}

        ${checklist ? `<section class="section" id="checklist">
          <div class="section-head"><div><h2>Checklist do módulo</h2><p>Marque só o que você conferiu de verdade.</p></div></div>
          <div class="checkpoint" style="background:#fff"><ul>${checklist}</ul></div>
        </section>` : ''}
      </div>
    </div>
  </div>`;
}

function renderBloco(mod, b) {
  const passos = b.passos.map((p) => renderPasso(mod, b, p)).join('');
  const cod = b.codigo ? blocoCodigo({ titulo: 'código', codigo: b.codigo }) : '';
  const lista = (b.lista || []).length
    ? `<div class="lista-cards">${b.lista.map((l) => `<div class="lista-item"><strong>${esc(l.titulo)}</strong><span>${md(l.texto)}</span></div>`).join('')}</div>`
    : '';
  const checkpoint = b.checkpoint ? `
    <div class="checkpoint">
      <h4>${esc(b.checkpoint.titulo || 'Checkpoint')}</h4>
      <ul>${b.checkpoint.itens.map((it, i) => {
        const key = `${mod.id}.${b.id}.chk.${i}`;
        const feito = statusDe(key) === 'ok';
        return `<li class="${feito ? 'feito' : ''}"><input type="checkbox" data-check="${key}" ${feito ? 'checked' : ''}><span>${md(it)}</span></li>`;
      }).join('')}</ul>
    </div>` : '';

  return `<article class="bloco" id="${b.id}" data-bloco="${b.id}">
    <div class="bloco-head">
      <div class="bloco-num">${esc(b.numero)}</div>
      <div>
        <h2>${esc(b.titulo)}</h2>
        <div class="sub">${esc(b.sub || b.tempo || '')}</div>
      </div>
    </div>
    <div class="bloco-body">
      ${b.porQue ? `<div class="porque-box"><strong>Por que isso importa</strong>${md(b.porQue)}</div>` : ''}
      ${(b.paragrafos || []).map((p) => `<p>${md(p)}</p>`).join('')}
      ${lista}
      ${cod}
      <div class="passos">${passos}</div>
      ${checkpoint}
    </div>
  </article>`;
}

function renderPasso(mod, b, p) {
  const item = `${mod.id}.${b.id}.${p.n}`;
  const st = statusDe(item);
  const cod = p.codigo ? blocoCodigo({ titulo: 'digite exatamente assim', codigo: p.codigo }) : '';
  const erros = (p.erros || []);
  const diag = `
    <div class="diag" hidden>
      <div class="diag-head">O que fazer agora <span>${erros.length ? erros.length + ' causas comuns' : 'checklist rápido'}</span></div>
      ${erros.length
        ? erros.map((e) => `<details class="diag-item">
            <summary>${md(e.sintoma)}</summary>
            <div class="diag-content">
              ${e.causa ? `<div class="causa"><strong>Causa provável:</strong> ${md(e.causa)}</div>` : ''}
              <ol>${(e.solucao || []).map((s) => `<li>${md(s)}</li>`).join('')}</ol>
            </div>
          </details>`).join('')
        : `<div class="diag-content" style="padding:14px">
            <ol><li>Leia o passo de novo, devagar, comparando com a tela do seu Excel.</li>
            <li>Confira se você está no arquivo certo e na aba certa.</li>
            <li>Use o botão <strong>Tirar dúvida</strong> no topo: descreva o que você vê.</li></ol>
          </div>`}
      <div class="diag-foot">
        Não resolveu? Descreva o que aparece na sua tela.
        <textarea rows="2" data-duvida="${item}" placeholder="Ex.: cliquei em OK e a guia não apareceu"></textarea>
        <div class="row"><button class="btn btn-ghost btn-sm" data-enviar-duvida="${item}">Enviar para o professor</button>
        <span class="small muted">Ajuda a turma inteira: os travamentos viram estatística.</span></div>
      </div>
    </div>`;

  return `<div class="passo ${st === 'ok' ? 'done' : ''}" data-item="${item}">
    <div class="passo-num">${st === 'ok' ? '✓' : p.n}</div>
    <div class="passo-body">
      <div class="acao">${md(p.acao)}</div>
      ${p.detalhe ? `<div class="detalhe">${md(p.detalhe)}</div>` : ''}
      ${cod}
      ${p.dica ? `<p class="small" style="color:var(--primary-dark);margin:6px 0 0">Dica: ${md(p.dica)}</p>` : ''}
      <div class="conferir">
        <div class="lbl">✓ Como conferir</div>
        <p>${md(p.conferir)}</p>
        <div class="passo-actions">
          <button data-status="ok" class="${st === 'ok' ? 'on-ok' : ''}">Consegui</button>
          <button data-status="travou" class="${st === 'travou' ? 'on-travou' : ''}">Não apareceu</button>
          <button data-status="erro" class="${st === 'erro' ? 'on-erro' : ''}">Deu erro</button>
        </div>
      </div>
      ${diag}
    </div>
  </div>`;
}

/* =========================================================
   BUSCA DE DÚVIDAS
   ========================================================= */
function sintomas() {
  const lista = [];
  modulos.forEach((m) => {
    (m.blocos || []).forEach((b) => {
      (b.passos || []).forEach((p) => {
        (p.erros || []).forEach((e) => {
          lista.push({
            sintoma: e.sintoma,
            causa: e.causa,
            solucao: e.solucao || [],
            onde: `Módulo ${m.numero} · ${b.titulo} · passo ${p.n}`,
            href: `#/m/${m.id}/b/${b.id}`,
            mod: m.numero,
          });
        });
      });
    });
  });
  return lista;
}

const DICAS_GERAIS = [
  { sintoma: 'O Excel bloqueou as macros e aparece uma faixa amarela', causa: 'Proteção do Windows para arquivos baixados ou de outra máquina.', solucao: ['Clique em "Habilitar Conteúdo" apenas se o arquivo for seu ou da aula.', 'Se a faixa não aparecer: feche o Excel, botão direito no arquivo → Propriedades → marque Desbloquear.'], onde: 'Geral', href: '#/m/m1/b/b6', mod: 1 },
  { sintoma: 'O código ficou amarelo e o Excel parou de responder', causa: 'O VBA pausou num erro de execução.', solucao: ['Clique em "Redefinir" (quadradinho azul) no editor.', 'Leia a linha amarela: é ali que está o problema.', 'Corrija e rode de novo com F5.'], onde: 'Geral', href: '#/m/m1/b/b2', mod: 1 },
  { sintoma: 'Salvei e o Excel avisou que vai remover recursos', causa: 'O arquivo está em .xlsx, que não guarda macros.', solucao: ['Cancele o salvamento.', 'Arquivo → Salvar Como → tipo "Pasta de Trabalho Habilitada para Macro (*.xlsm)".'], onde: 'Geral', href: '#/m/m1/b/b1', mod: 1 },
  { sintoma: 'Meu botão não faz nada quando clico', causa: 'Shape sem macro atribuída ou botão em modo de seleção.', solucao: ['Clique numa célula vazia e depois no botão.', 'Botão direito na borda → Atribuir Macro → escolha a macro certa.', 'Confirme que a macro está num módulo padrão e não é Private.'], onde: 'Geral', href: '#/m/m1/b/b6', mod: 1 },
];

export function duvidas() {
  const total = sintomas().length + DICAS_GERAIS.length;
  const chips = ['Botão não funciona', 'Macro sumiu', 'Erro no código', 'Formulário não abre', 'Gráfico não atualiza', 'Login não aparece', 'Não consigo editar célula'];
  return `
  <section class="busca-hero">
    <div class="wrap">
      <span class="eyebrow">Tirar dúvida</span>
      <h1 style="font-size:clamp(1.7rem,3.4vw,2.4rem);font-weight:800">O que está acontecendo na sua tela?</h1>
      <p class="lead" style="color:var(--ink-2);max-width:62ch;margin-top:10px">Descreva o sintoma com suas palavras. A busca procura em ${total} diagnósticos do curso — do erro de compilação ao gráfico que não atualiza.</p>
      <div class="busca-box">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 10-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill="currentColor"/></svg>
        <input id="busca" type="search" placeholder="Ex.: cliquei no botão e nada aconteceu" autocomplete="off">
      </div>
      <div class="chips">${chips.map((c) => `<button class="chip" data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    </div>
  </section>
  <section class="section" style="padding-top:20px">
    <div class="wrap" id="resultados"></div>
  </section>`;
}

export function renderResultados(termo = '') {
  const alvo = normaliza(termo).trim();
  const todos = [...sintomas(), ...DICAS_GERAIS];
  const achados = !alvo ? todos.slice(0, 12) : todos
    .map((s) => {
      const txt = normaliza(`${s.sintoma} ${s.causa} ${(s.solucao || []).join(' ')} ${s.onde}`);
      let score = 0;
      alvo.split(/\s+/).forEach((palavra) => {
        if (palavra.length < 3) return;
        if (normaliza(s.sintoma).includes(palavra)) score += 3;
        else if (txt.includes(palavra)) score += 1;
      });
      return { ...s, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30);

  if (!achados.length) {
    return `<div class="atividade center" style="padding:40px 20px">
      <h3 style="margin-bottom:6px">Não achei esse sintoma</h3>
      <p class="muted">Tente descrever o que aparece na tela com outras palavras — por exemplo "mensagem de erro ao salvar" em vez de "não funciona".</p>
      <a class="btn btn-ghost" href="#/m/m1">Voltar para o módulo 1</a>
    </div>`;
  }

  return `<p class="small muted mb-2">${achados.length} diagnóstico${achados.length > 1 ? 's' : ''}${alvo ? ` para "${esc(termo)}"` : ' mais comuns'}</p>
    ${achados.map((s) => `<details class="resultado">
      <summary><span class="tag">M${s.mod}</span><span>${md(s.sintoma)}</span></summary>
      <div class="corpo">
        ${s.causa ? `<div class="causa" style="background:var(--amber-soft);padding:9px 12px;border-radius:8px;margin-bottom:10px"><strong>Causa provável:</strong> ${md(s.causa)}</div>` : ''}
        <strong>Como resolver:</strong>
        <ol>${(s.solucao || []).map((x) => `<li>${md(x)}</li>`).join('')}</ol>
        <div class="onde">Encontrado em: <a href="${esc(s.href)}">${esc(s.onde)}</a></div>
      </div>
    </details>`).join('')}`;
}

/* =========================================================
   GLOSSÁRIO
   ========================================================= */
export function glossarioPage() {
  const itens = [...glossario].sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'));
  return `
  <section class="busca-hero">
    <div class="wrap">
      <span class="eyebrow">Glossário</span>
      <h1 style="font-size:clamp(1.7rem,3.4vw,2.4rem);font-weight:800">Os termos do curso, sem jargão</h1>
      <p class="lead" style="color:var(--ink-2);max-width:62ch;margin-top:10px">${itens.length} verbetes em português claro. Use quando aparecer uma palavra que você não sabe explicar com as suas próprias palavras.</p>
      <div class="busca-box">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 10-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill="currentColor"/></svg>
        <input id="busca-gloss" type="search" placeholder="Buscar termo" autocomplete="off">
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:20px"><div class="wrap"><dl class="gloss" id="lista-gloss">
    ${itens.map((g) => `<div class="gloss-item" data-termo="${esc(normaliza(g.termo + ' ' + g.def))}"><dt>${esc(g.termo)}</dt><dd>${md(g.def)}</dd></div>`).join('')}
  </dl></div></section>`;
}

/* =========================================================
   PAINEL DO PROFESSOR
   ========================================================= */
export function professor() {
  return `<section class="section"><div class="wrap" id="gestao-root"><p class="muted">Carregando a gestão…</p></div></section>`;
}

export function renderGestao(cursos, turmas, alunos, turmaSelecionada) {
  const cursoChecks = (cursos || []).filter((c) => c.ativo).map((c) => `
    <label class="checkline"><input type="checkbox" class="turma-curso-check" value="${esc(c.curso_id)}" ${c.slug === 'pdv-excel' ? 'checked' : ''}><span><strong>${esc(c.titulo)}</strong><small>${esc(c.descricao)}</small></span></label>`).join('');
  const turmaOptions = (turmas || []).filter((t) => t.ativa).map((t) => `<option value="${esc(t.turma_id)}" ${t.turma_id === turmaSelecionada ? 'selected' : ''}>${esc(t.turma_nome)} · ${esc(t.codigo)}</option>`).join('');
  const rowsTurmas = (turmas || []).map((t) => `<tr>
    <td><strong>${esc(t.turma_nome)}</strong><div class="small muted">${esc(t.cursos || 'Sem curso vinculado')}</div></td>
    <td><code class="codigo-turma">${esc(t.codigo)}</code></td><td>${t.alunos}</td>
    <td><span class="pill ${t.ativa ? 'ok' : 'erro'}">${t.ativa ? 'Ativa' : 'Inativa'}</span></td>
    <td><div class="row-actions"><button class="btn btn-ghost btn-sm" data-edit-turma="${esc(t.turma_id)}">Editar</button><button class="btn btn-soft btn-sm" data-ver-turma="${esc(t.turma_id)}">Alunos</button><button class="btn btn-ghost btn-sm" data-ver-progresso="${esc(t.codigo)}">Progresso</button></div></td>
  </tr>`).join('');
  const rowsAlunos = (alunos || []).map((a) => `<tr>
    <td><strong>${esc(a.aluno_nome)}</strong></td><td><span class="pill ${a.ativo ? 'ok' : 'erro'}">${a.ativo ? 'Ativo' : 'Inativo'}</span></td>
    <td>${a.ok_total || 0}</td><td>${a.travou_total || 0}</td><td>${a.erro_total || 0}</td>
    <td><div class="row-actions"><button class="btn btn-ghost btn-sm" data-edit-aluno="${esc(a.aluno_id)}">Editar</button><button class="btn btn-ghost btn-sm" data-toggle-aluno="${esc(a.aluno_id)}" data-ativo="${a.ativo ? 'true' : 'false'}">${a.ativo ? 'Desativar' : 'Ativar'}</button></div></td>
  </tr>`).join('');
  return `
  <div class="admin-head"><div><span class="eyebrow">Gestão do curso</span><h1>Turmas e alunos</h1><p class="lead">Cadastre as turmas, vincule o curso PDV e controle quem pode entrar.</p></div><button id="btn-prof-sair" class="btn btn-ghost">Sair</button></div>
  <div class="stats admin-stats">
    <div class="stat"><strong>${cursos.length}</strong><span>curso${cursos.length === 1 ? '' : 's'} disponível${cursos.length === 1 ? '' : 'is'}</span></div>
    <div class="stat"><strong>${turmas.length}</strong><span>turmas cadastradas</span></div>
    <div class="stat"><strong>${turmas.filter((t) => t.ativa).length}</strong><span>turmas ativas</span></div>
    <div class="stat"><strong>${turmas.reduce((n, t) => n + Number(t.alunos || 0), 0)}</strong><span>alunos ativos</span></div>
  </div>
  <section class="admin-section" id="sec-turmas">
    <div class="section-head"><div><h2>Turmas</h2><p>O código é gerado automaticamente ao criar cada turma.</p></div></div>
    <form id="turma-form" class="atividade admin-form">
      <input type="hidden" id="turma-id">
      <div class="admin-form-grid"><div class="field"><label for="turma-nome">Nome da turma</label><input id="turma-nome" placeholder="Ex.: Excel Básico — manhã" required></div>
      <label class="switchline"><input type="checkbox" id="turma-ativa" checked><span>Turma ativa</span></label></div>
      <fieldset class="course-field"><legend>Cursos vinculados</legend>${cursoChecks || '<p class="small muted">Nenhum curso disponível.</p>'}</fieldset>
      <div class="row"><button class="btn btn-primary" type="submit" id="salvar-turma">Criar turma e gerar código</button><button class="btn btn-ghost" type="button" id="limpar-turma">Limpar</button><span class="small muted" id="turma-feedback"></span></div>
    </form>
    <div class="table-scroll"><table class="tabela"><thead><tr><th>Turma / cursos</th><th>Código de acesso</th><th>Alunos</th><th>Status</th><th>Ações</th></tr></thead><tbody>${rowsTurmas || '<tr><td colspan="5">Ainda não há turmas cadastradas.</td></tr>'}</tbody></table></div>
  </section>
  <section class="admin-section" id="sec-alunos">
    <div class="section-head"><div><h2>Alunos</h2><p>O aluno entra usando o nome cadastrado e o código da turma selecionada.</p></div></div>
    <div class="atividade admin-form">
      <div class="field"><label for="aluno-turma">Turma</label><select id="aluno-turma"><option value="">Selecione uma turma ativa</option>${turmaOptions}</select></div>
      <form id="aluno-form" class="admin-form-grid">
        <input type="hidden" id="aluno-id"><div class="field"><label for="aluno-nome">Nome do aluno</label><input id="aluno-nome" placeholder="Ex.: Ana Souza" required></div>
        <label class="switchline"><input type="checkbox" id="aluno-ativo" checked><span>Aluno ativo</span></label>
        <div class="row full-row"><button class="btn btn-primary" type="submit" id="salvar-aluno">Cadastrar aluno</button><button class="btn btn-ghost" type="button" id="limpar-aluno">Limpar</button><span class="small muted" id="aluno-feedback"></span></div>
      </form>
    </div>
    <div class="table-scroll"><table class="tabela"><thead><tr><th>Aluno</th><th>Status</th><th>Passos ok</th><th>Travou</th><th>Erros</th><th>Ações</th></tr></thead><tbody>${rowsAlunos || '<tr><td colspan="6">Nenhum aluno cadastrado nesta turma.</td></tr>'}</tbody></table></div>
  </section>
  <section class="admin-section" id="progresso-turma" hidden><div class="section-head"><div><h2>Progresso da turma</h2></div></div><div id="painel"></div></section>`;
}

export function renderPainel(dados, travas, codigo) {
  const totalAlunos = dados.length;
  const ativos = dados.filter((d) => (d.ok_total || 0) > 0).length;
  const travados = dados.filter((d) => (d.travou_total || 0) + (d.erro_total || 0) > 0).length;
  const maxItens = modulos.reduce((a, m) => a + itensDoModulo(m).length, 0);

  const linhas = dados.map((d) => {
    const pct = maxItens ? Math.round(((d.ok_total || 0) / maxItens) * 100) : 0;
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:9px"><span class="avatar">${esc(iniciais(d.nome))}</span><strong>${esc(d.nome)}</strong></div></td>
      <td><div class="barra"><div class="mini-bar"><i style="width:${pct}%"></i></div><span class="small muted">${pct}%</span></div></td>
      <td><span class="pill ok">${d.ok_total || 0}</span></td>
      <td><span class="pill travou">${d.travou_total || 0}</span></td>
      <td><span class="pill erro">${d.erro_total || 0}</span></td>
      <td class="small muted">${dataCurta(d.ultimo_acesso)}</td>
    </tr>`;
  }).join('');

  const topTravas = (travas || []).slice(0, 12).map((t) => {
    const [modId, blocoId] = String(t.item).split('.');
    const m = getModulo(modId);
    const b = m?.blocos?.find((x) => x.id === blocoId);
    const label = b ? `Módulo ${m.numero} · ${b.titulo} · ${t.item.split('.').pop()}` : t.item;
    return `<tr><td>${esc(label)}</td><td><span class="pill travou">${t.travou}</span></td><td><span class="pill erro">${t.erro}</span></td><td>${t.alunos}</td></tr>`;
  }).join('');

  return `
    <div class="stats">
      <div class="stat"><strong>${totalAlunos}</strong><span>alunos na turma ${esc(codigo)}</span></div>
      <div class="stat"><strong>${ativos}</strong><span>já concluíram algum passo</span></div>
      <div class="stat"><strong>${travados}</strong><span>com travamento registrado</span></div>
      <div class="stat"><strong>${(travas || []).length}</strong><span>pontos de dificuldade</span></div>
    </div>

    <h3 style="font-size:1.05rem;margin-bottom:10px">Progresso por aluno</h3>
    ${dados.length ? `<table class="tabela"><thead><tr><th>Aluno</th><th>Avanço</th><th>Passos ok</th><th>Não apareceu</th><th>Erro</th><th>Último acesso</th></tr></thead><tbody>${linhas}</tbody></table>`
      : `<div class="atividade center"><p class="muted">Nenhum aluno entrou nessa turma ainda. Compartilhe o link do site e o código <strong>${esc(codigo)}</strong>.</p></div>`}

    ${topTravas ? `<h3 style="font-size:1.05rem;margin:28px 0 10px">Onde a turma mais trava</h3>
      <p class="small muted" style="margin-bottom:10px">Use isto para decidir onde parar a aula e explicar de novo — ou para corrigir o material.</p>
      <table class="tabela"><thead><tr><th>Passo</th><th>Não apareceu</th><th>Erro</th><th>Alunos</th></tr></thead><tbody>${topTravas}</tbody></table>` : ''}
  `;
}

export function naoEncontrado() {
  return `<section class="entrada"><div class="entrada-card center">
    <h1>Página não encontrada</h1>
    <p class="muted">O endereço existe? Talvez o módulo ainda não tenha sido publicado.</p>
    <a class="btn btn-primary" href="#/">Voltar ao início</a>
  </div></section>`;
}
