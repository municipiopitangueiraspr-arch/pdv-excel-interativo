// Utilitários de interface compartilhados por todas as páginas.

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Mini-markdown seguro: **negrito**, `código` e quebras de linha.
export function md(s) {
  if (s == null) return '';
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\n/g, '<br>');
  return t;
}

const KEYWORDS = [
  'Sub', 'End', 'Dim', 'As', 'If', 'Then', 'Else', 'ElseIf', 'For', 'To', 'Next', 'Do', 'Loop',
  'While', 'Wend', 'With', 'Set', 'Call', 'Exit', 'Private', 'Public', 'Const', 'Option', 'Explicit',
  'Function', 'Select', 'Case', 'On', 'Error', 'GoTo', 'Resume', 'ByVal', 'ByRef', 'Not', 'And', 'Or',
  'Is', 'Nothing', 'Me', 'True', 'False', 'Integer', 'Long', 'String', 'Double', 'Boolean',
  'Worksheet', 'Range', 'Cells', 'MsgBox', 'ThisWorkbook', 'Worksheets', 'Application', 'ActiveCell',
  'vbYesNo', 'vbInformation', 'vbExclamation', 'vbQuestion', 'vbCritical', 'xlUp', 'xlDown',
  'xlSheetVeryHidden', 'xlSheetVisible', 'Trim', 'UCase', 'LCase', 'CDbl', 'CLng', 'CStr', 'IsNumeric',
  'Show', 'Unload', 'Close', 'Activate', 'Visible', 'Value', 'Caption', 'SetFocus', 'Clear', 'AddItem',
  'Now', 'Date', 'SaveChanges', 'Password', 'Structure', 'ScreenUpdating', 'RefreshAll',
  'CalculateFull', 'Description', 'Count', 'Rows', 'Columns', 'NumberFormat', 'TabIndex', 'Refresh',
];
const KW_RE = new RegExp(`\\b(${KEYWORDS.join('|')})\\b`, 'g');

export function highlight(code) {
  return String(code)
    .split('\n')
    .map((line) => {
      let inStr = false; let corte = -1;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (c === '"') inStr = !inStr;
        else if (c === "'" && !inStr) { corte = i; break; }
      }
      let codigo = corte >= 0 ? line.slice(0, corte) : line;
      const comentario = corte >= 0 ? line.slice(corte) : '';
      const strs = [];
      codigo = esc(codigo).replace(/"([^"]*)"/g, (_, g) => { strs.push(g); return `\u0000${strs.length - 1}\u0000`; });
      codigo = codigo.replace(KW_RE, '<span class="tok-k">$1</span>');
      codigo = codigo.replace(/\u0000(\d+)\u0000/g, (_, i) => `<span class="tok-s">&quot;${strs[+i]}&quot;</span>`);
      const com = comentario ? `<span class="tok-c">${esc(comentario)}</span>` : '';
      return codigo + com;
    })
    .join('\n');
}

let contadorCodigo = 0;
export function blocoCodigo({ titulo, codigo, linguagem = 'VBA' }) {
  const id = `cod${++contadorCodigo}`;
  return `<div class="codigo">
    <header><span>${esc(titulo || linguagem)}</span><button class="copy" data-copy="${id}">copiar</button></header>
    <pre id="${id}" data-raw="${esc(codigo)}"><code>${highlight(codigo)}</code></pre>
  </div>`;
}

export function toast(msg, ms = 2600) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, ms);
}

export function abrirModal(html) {
  const modal = document.getElementById('modal');
  const overlay = document.getElementById('overlay');
  modal.innerHTML = `<button class="close" aria-label="Fechar">&times;</button>${html}`;
  modal.hidden = false;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.close').onclick = fecharModal;
  overlay.onclick = fecharModal;
  const primeiro = modal.querySelector('input, button:not(.close)');
  if (primeiro) setTimeout(() => primeiro.focus(), 30);
}

export function fecharModal() {
  document.getElementById('modal').hidden = true;
  document.getElementById('overlay').hidden = true;
  document.body.style.overflow = '';
}

export function iniciais(nome) {
  return String(nome || '?')
    .trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

export function dataCurta(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' ' +
         d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export function normaliza(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Listener global para botões de copiar código
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const pre = document.getElementById(btn.dataset.copy);
  if (!pre) return;
  const texto = pre.dataset.raw || pre.textContent;
  navigator.clipboard?.writeText(texto).then(
    () => { btn.textContent = 'copiado'; toast('Código copiado.'); setTimeout(() => { btn.textContent = 'copiar'; }, 1600); },
    () => toast('Não foi possível copiar.'),
  );
});
