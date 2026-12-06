// PDF to Excel: reads text positions with PDF.js, groups them into lines and columns.
import * as pdfjs from '../vendor/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;

const wait = () => new Promise((r) => (window.ODD ? r() : document.addEventListener('DOMContentLoaded', r)));
await wait();
const ODD = window.ODD;
const app = document.querySelector('[data-app]');

async function readPages(file, onProgress) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const pages = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    pages.push(tc.items.filter((i) => i.str && i.str.trim()).map((i) => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || 10 })));
    onProgress(p / doc.numPages);
  }
  return pages;
}

function toRows(items, gap) {
  // group into lines by y (tolerance relative to font height)
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  for (const it of sorted) {
    const ln = lines.find((l) => Math.abs(l.y - it.y) <= Math.max(2, it.h * 0.45));
    if (ln) ln.items.push(it); else lines.push({ y: it.y, items: [it] });
  }
  // split each line into cells by gaps
  const cellLines = lines.map((l) => {
    const its = l.items.sort((a, b) => a.x - b.x); const cells = [];
    for (const it of its) {
      const last = cells[cells.length - 1];
      const charW = it.w / Math.max(1, it.s.length);
      if (last && it.x - last.end < Math.max(gap / 2, charW * 0.6)) {
        last.s += (it.x - last.end > charW * 0.25 ? ' ' : '') + it.s; last.end = it.x + it.w;
      } else cells.push({ s: it.s, x: it.x, end: it.x + it.w });
    }
    return cells;
  });
  // column anchors: cluster left edges
  const xs = cellLines.flat().map((c) => c.x).sort((a, b) => a - b);
  const anchors = [];
  for (const x of xs) { const a = anchors[anchors.length - 1]; if (a && x - a.max <= gap) { a.max = x; a.n++; } else anchors.push({ min: x, max: x, n: 1 }); }
  const cols = anchors.filter((a) => a.n >= 2 || anchors.length < 4);
  const colOf = (x) => { let best = 0, bd = Infinity; cols.forEach((a, i) => { const d = x < a.min ? a.min - x : x > a.max ? x - a.max : 0; if (d < bd) { bd = d; best = i; } }); return best; };
  return cellLines.map((cells) => { const row = Array(cols.length).fill(''); cells.forEach((c) => { const i = colOf(c.x); row[i] = row[i] ? row[i] + ' ' + c.s : c.s; }); return row.map((v) => v.trim()); })
    .filter((r) => r.some((v) => v));
}

let state = null;
function render() {
  const { name, pages } = state;
  const gap = +app.querySelector('[data-gap]').value;
  const sel = app.querySelector('[data-page]').value;
  state.tables = pages.map((items) => toRows(items, gap));
  const rows = sel === 'all' ? state.tables.flat() : state.tables[+sel] || [];
  const width = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const norm = rows.map((r) => { const x = r.slice(); while (x.length < width) x.push(''); return x; });
  app.querySelector('[data-facts]').textContent = `${pages.length} page${pages.length > 1 ? 's' : ''} · ${norm.length.toLocaleString('fr-FR')} lignes × ${width} colonnes affichées`;
  ODD.grid(app.querySelector('[data-grid]'), Array.from({ length: width }, (_, i) => 'Colonne ' + (i + 1)), norm);
  state.current = norm;
}

async function load(file) {
  app.hidden = false;
  if (file.size > 25 * 1024 * 1024) { app.innerHTML = '<div class="app-card"><p class="err">Les PDF jusqu’à 25 Mo sont acceptés.</p></div>'; return; }
  app.innerHTML = '<div class="app-card"><div class="progress"><span></span></div><p class="app-facts" style="padding:0 16px 14px">Lecture des pages…</p></div>';
  try {
    const pages = await readPages(file, (f) => { const s = app.querySelector('.progress span'); if (s) s.style.width = (f * 100).toFixed(0) + '%'; });
    if (!pages.some((p) => p.length)) { app.innerHTML = '<div class="app-card"><p class="err">Aucun texte n’a été trouvé dans ce PDF. Il s’agit probablement d’une image numérisée, qui nécessite un OCR.</p></div>'; return; }
    state = { name: file.name, pages };
    app.innerHTML = `<div class="app-card">
      <div class="app-head"><div><div class="app-file">${ODD.esc(file.name)}</div><div class="app-facts" data-facts></div></div>
      <div class="app-actions"><button class="btn-line" data-csv>Télécharger le CSV</button><button class="btn-dark" data-xlsx>Télécharger le .xlsx</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div class="app-bar"><label>Pages <select data-page><option value="all">Toutes les pages réunies</option>${pages.map((_, i) => `<option value="${i}">Page ${i + 1}</option>`).join('')}</select></label>
      <label>Écart entre colonnes <input type="range" min="4" max="40" value="12" data-gap> </label><span style="font-size:12.5px;color:#9aa1ab">Augmentez-le si les colonnes sont trop découpées</span></div>
      <div data-grid></div></div>`;
    app.querySelector('.app-bar').addEventListener('input', render);
    const base = file.name.replace(/\.pdf$/i, '');
    app.querySelector('[data-csv]').onclick = () => ODD.download(base + '.csv', ODD.toCSV(state.current));
    app.querySelector('[data-xlsx]').onclick = () => {
      const wb = XLSX.utils.book_new();
      if (app.querySelector('[data-page]').value === 'all') {
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(state.current), 'Toutes les pages');
        state.tables.forEach((t, i) => t.length && XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(t), 'Page ' + (i + 1)));
      } else XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(state.current), 'Page ' + (+app.querySelector('[data-page]').value + 1));
      ODD.download(base + '.xlsx', new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })]));
    };
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
    render();
    app.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) { app.innerHTML = `<div class="app-card"><p class="err">Impossible de lire ce PDF : ${ODD.esc(e.message)}</p></div>`; }
}

ODD.bindDrop(document.querySelector('[data-drop]'), load);
