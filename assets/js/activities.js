import { esc, md, highlight, toast } from './ui.js?v=20261203-authflow2';
import { registrarAtividade } from './state.js?v=20261203-authflow2';

const TAG = {
  quiz: 'Múltipla escolha',
  ligar: 'Ligar colunas',
  'achar-erro': 'Caça ao erro',
  completar: 'Completar o código',
};

export function renderAtividade(atv) {
  const tag = TAG[atv.tipo] || 'Atividade';
  let corpo = '';
  if (atv.tipo === 'quiz') corpo = quizHTML(atv);
  else if (atv.tipo === 'ligar') corpo = ligarHTML(atv);
  else if (atv.tipo === 'achar-erro') corpo = acharErroHTML(atv);
  else if (atv.tipo === 'completar') corpo = completarHTML(atv);
  return `<div class="atividade" data-atv="${esc(atv.id)}" data-tipo="${esc(atv.tipo)}">
    <span class="atividade-tag">${esc(tag)}</span>
    <h3>${md(atv.titulo)}</h3>
    <div class="enun">${md(atv.enunciado)}</div>
    ${corpo}
    <div class="atv-result"></div>
  </div>`;
}

/* ---------------- múltipla escolha ---------------- */
function quizHTML(atv) {
  const alts = (atv.alternativas || []).map((a, i) => `
    <button data-i="${i}">
      <span class="letra">${String.fromCharCode(65 + i)}</span>
      <span>${md(a.texto)}</span>
    </button>`).join('');
  return `<div class="alt">${alts}</div><div class="feedback"></div>`;
}

function initQuiz(root) {
  const botoes = [...root.querySelectorAll('.alt button')];
  const fb = root.querySelector('.feedback');
  const atvId = root.dataset.atv;
  const atv = window.__atvIndex?.[atvId];
  if (!atv) return;
  let acertos = 0; let tentativas = 0;

  botoes.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (botoes.some((b) => b.disabled)) return;
      const i = +btn.dataset.i;
      const alt = atv.alternativas[i];
      tentativas++;
      botoes.forEach((b) => { b.disabled = true; });
      botoes.forEach((b, j) => {
        if (atv.alternativas[j].correta) b.classList.add('correct');
      });
      if (alt.correta) {
        acertos = 1;
        btn.classList.add('correct');
        fb.className = 'feedback show ok';
        const texto = alt.feedback || atv.explicacao || '';
        // Alguns feedbacks já começam com "Isso." — nesse caso o prefixo não entra.
        const jaTemPrefixo = /^(isso|exato|certo|correto)\b/i.test(texto.trim());
        fb.innerHTML = jaTemPrefixo ? md(texto) : `<strong>Isso.</strong> ${md(texto)}`;
      } else {
        btn.classList.add('wrong');
        fb.className = 'feedback show no';
        fb.innerHTML = `<strong>Ainda não.</strong> ${md(alt.feedback || '')}${atv.explicacao ? '<br><br>' + md(atv.explicacao) : ''}`;
      }
      finalizar(root, atv, acertos, 1, { escolha: i, tentativas });
    });
  });
}

/* ---------------- ligar colunas ---------------- */
function embaralha(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function ligarHTML(atv) {
  const pares = atv.pares || [];
  const esquerda = pares.map((p, i) => `<div class="ligar-item" data-lado="a" data-i="${i}">${md(p.a)}</div>`).join('');
  const direita = embaralha(pares.map((p, i) => ({ ...p, i })))
    .map((p) => `<div class="ligar-item" data-lado="b" data-i="${p.i}">${md(p.b)}</div>`).join('');
  return `<div class="ligar"><div class="ligar-col">${esquerda}</div><div class="ligar-col">${direita}</div></div>
    <div class="feedback"></div>`;
}

function initLigar(root) {
  const itens = [...root.querySelectorAll('.ligar-item')];
  const fb = root.querySelector('.feedback');
  const atv = window.__atvIndex?.[root.dataset.atv];
  if (!atv) return;
  let selA = null; let selB = null; let feitos = 0; let erros = 0;
  const total = (atv.pares || []).length;

  const limpa = () => {
    itens.forEach((i) => { if (!i.classList.contains('done')) i.classList.remove('sel'); });
    selA = null; selB = null;
  };

  itens.forEach((item) => {
    item.addEventListener('click', () => {
      if (item.classList.contains('done')) return;
      const lado = item.dataset.lado;
      if (lado === 'a') { if (selA) selA.classList.remove('sel'); selA = item; }
      else { if (selB) selB.classList.remove('sel'); selB = item; }
      item.classList.add('sel');

      if (selA && selB) {
        if (selA.dataset.i === selB.dataset.i) {
          selA.classList.add('done'); selB.classList.add('done');
          selA.classList.remove('sel'); selB.classList.remove('sel');
          feitos++;
          selA = null; selB = null;
          if (feitos === total) {
            fb.className = 'feedback show ok';
            fb.innerHTML = `<strong>Pares completos.</strong> ${md(atv.explicacao || '')}`;
            finalizar(root, atv, Math.max(0, total - erros), total, { erros });
          }
        } else {
          erros++;
          const a = selA; const b = selB;
          b.classList.add('wrong');
          setTimeout(() => { a.classList.remove('sel'); b.classList.remove('sel'); }, 450);
          fb.className = 'feedback show no';
          fb.innerHTML = '<strong>Não é esse par.</strong> Releia o lado esquerdo e tente de novo.';
          setTimeout(() => { fb.className = 'feedback'; }, 1800);
          selA = null; selB = null;
        }
      }
    });
  });
}

/* ---------------- caça ao erro ---------------- */
function acharErroHTML(atv) {
  const linhas = (atv.linhas || []).map((l, i) => `
    <div class="ligar-item" data-linha="${i}" style="font-family:var(--mono);font-size:.8rem;display:flex;gap:10px">
      <span style="color:var(--ink-3);width:18px;text-align:right;flex-shrink:0">${i + 1}</span>
      <span>${highlight(l.texto)}</span>
    </div>`).join('');
  return `<div class="ligar-col" style="margin-top:14px">${linhas}</div>
    <div class="feedback"></div>
    <p class="small muted" style="margin-top:8px">Clique na linha que está errada.</p>`;
}

function initAcharErro(root) {
  const itens = [...root.querySelectorAll('[data-linha]')];
  const fb = root.querySelector('.feedback');
  const atv = window.__atvIndex?.[root.dataset.atv];
  if (!atv) return;
  let tentativas = 0;
  itens.forEach((item) => {
    item.addEventListener('click', () => {
      if (itens.some((i) => i.classList.contains('done'))) return;
      const l = atv.linhas[+item.dataset.linha];
      tentativas++;
      if (l.erro) {
        item.classList.add('done');
        item.style.borderColor = 'var(--red)';
        item.style.background = 'var(--red-soft)';
        fb.className = 'feedback show ok';
        fb.innerHTML = `<strong>Achou.</strong> ${md(l.porque || atv.explicacao || '')}`;
        finalizar(root, atv, 1, 1, { tentativas });
      } else {
        item.style.borderColor = 'var(--red-line)';
        item.style.background = 'var(--red-soft)';
        setTimeout(() => { item.style.borderColor = ''; item.style.background = ''; }, 700);
        fb.className = 'feedback show no';
        fb.innerHTML = '<strong>Essa linha está certa.</strong> Procure outra.';
      }
    });
  });
}

/* ---------------- completar ---------------- */
function completarHTML(atv) {
  const codigo = (atv.codigo || '').split('\n').map((linha) => {
    let h = esc(linha);
    (atv.lacunas || []).forEach((l) => {
      h = h.replace(new RegExp(`___${l.id}___`, 'g'), `<span class="blank" data-lacuna="${l.id}">?</span>`);
    });
    return h;
  }).join('\n');

  const opcoes = (atv.lacunas || []).flatMap((l) => (l.opcoes || []).map((o) => ({ o, id: l.id })));
  const botoes = embaralha(opcoes)
    .map((x) => `<button data-op="${esc(x.o)}" data-lacuna="${x.id}">${esc(x.o)}</button>`).join('');

  return `<div class="codigo" style="margin-top:14px"><pre><code>${codigo}</code></pre></div>
    <div class="opcoes">${botoes}</div>
    <div class="feedback"></div>`;
}

function initCompletar(root) {
  const atv = window.__atvIndex?.[root.dataset.atv];
  if (!atv) return;
  const fb = root.querySelector('.feedback');
  const escolhas = {};
  const lacunas = [...root.querySelectorAll('.blank')];
  const botoes = [...root.querySelectorAll('.opcoes button')];

  const usadoPor = {};
  botoes.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lac = btn.dataset.lacuna;
      const op = btn.dataset.op;
      if (usadoPor[lac]) usadoPor[lac].classList.remove('sel');
      usadoPor[lac] = btn;
      botoes.forEach((b) => { if (b !== btn) b.classList.remove('sel'); });
      btn.classList.add('sel');
      escolhas[lac] = op;
      lacunas.filter((l) => l.dataset.lacuna === lac).forEach((l) => { l.textContent = op; });
      const faltam = (atv.lacunas || []).some((l) => !escolhas[l.id]);
      if (!faltam) avaliar();
    });
  });

  function avaliar() {
    let acertos = 0;
    (atv.lacunas || []).forEach((l) => {
      const ok = escolhas[l.id] === l.correta;
      if (ok) acertos++;
      lacunas.filter((x) => x.dataset.lacuna === l.id).forEach((x) => {
        x.style.color = ok ? 'var(--primary-dark)' : 'var(--red)';
        x.style.borderColor = ok ? 'var(--primary)' : 'var(--red)';
      });
    });
    const total = (atv.lacunas || []).length;
    if (acertos === total) {
      fb.className = 'feedback show ok';
      fb.innerHTML = `<strong>Código completo.</strong> ${md(atv.explicacao || '')}`;
    } else {
      fb.className = 'feedback show no';
      fb.innerHTML = `<strong>${acertos} de ${total} corretas.</strong> ${md(atv.explicacao || 'Tente outra combinação.')}`;
    }
    finalizar(root, atv, acertos, total, escolhas);
  }
}

/* ---------------- finalização comum ---------------- */
function finalizar(root, atv, acertos, total, respostas) {
  const out = root.querySelector('.atv-result');
  if (out) out.innerHTML = `<span class="pill ${acertos === total ? 'ok' : 'travou'}">${acertos}/${total}</span> registrado${navigator.onLine ? '' : ' (será enviado quando houver internet)'}`;
  registrarAtividade(atv.id, acertos, total, respostas);
  if (acertos === total) toast('Atividade concluída.');
}

export function initAtividades(container, atividades) {
  window.__atvIndex = window.__atvIndex || {};
  atividades.forEach((a) => { window.__atvIndex[a.id] = a; });
  container.querySelectorAll('.atividade').forEach((root) => {
    const tipo = root.dataset.tipo;
    if (tipo === 'quiz') initQuiz(root);
    else if (tipo === 'ligar') initLigar(root);
    else if (tipo === 'achar-erro') initAcharErro(root);
    else if (tipo === 'completar') initCompletar(root);
  });
}
