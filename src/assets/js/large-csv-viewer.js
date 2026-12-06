/* Large CSV viewer: never loads the whole file. One byte-level pass counts
   records (quote-aware) and remembers where every 1000th record starts;
   pages are then read with File.slice from the nearest checkpoint. */
(function () {
  const app = document.querySelector('[data-app]');
  const CHUNK = 4 * 1024 * 1024, STEP = 1000, PAGE = 100;
  const dec = () => new TextDecoder('utf-8');
  let state = null;

  async function index(file, onProgress) {
    const marks = [0]; // byte offset of record 0 (header), 1000, 2000...
    let rec = 0, inQ = false, pos = 0, lastByte = 10, bom = 0;
    const head = new Uint8Array(await file.slice(0, 3).arrayBuffer());
    if (head[0] === 0xef && head[1] === 0xbb && head[2] === 0xbf) { bom = 3; marks[0] = 3; }
    pos = bom;
    while (pos < file.size) {
      if (state && state.cancel) return null;
      const buf = new Uint8Array(await file.slice(pos, pos + CHUNK).arrayBuffer());
      for (let i = 0; i < buf.length; i++) {
        const b = buf[i];
        if (b === 34) inQ = !inQ;
        else if (b === 10 && !inQ) { rec++; if (rec % STEP === 0) marks.push(pos + i + 1); }
      }
      lastByte = buf[buf.length - 1];
      pos += buf.length;
      onProgress(pos / file.size);
    }
    if (lastByte !== 10) rec++; // final record without trailing newline
    return { marks, records: rec, bom };
  }

  // Read `count` records starting at record number `start` (0 = header).
  async function readRecords(start, count) {
    const { file, marks, delim } = state;
    const k = Math.min(Math.floor(start / STEP), marks.length - 1);
    let pos = marks[k], skip = start - k * STEP, inQ = false;
    let begin = skip === 0 ? pos : -1, found = 0, end = -1;
    const parts = [];
    while (pos < file.size && end < 0) {
      const buf = new Uint8Array(await file.slice(pos, pos + 1024 * 1024).arrayBuffer());
      for (let i = 0; i < buf.length; i++) {
        const b = buf[i];
        if (b === 34) inQ = !inQ;
        else if (b === 10 && !inQ) {
          if (skip > 0) { skip--; if (skip === 0) begin = pos + i + 1; }
          else if (++found === count) { end = pos + i + 1; break; }
        }
      }
      pos += buf.length;
    }
    if (begin < 0) return [];
    if (end < 0) end = file.size;
    parts.push(await file.slice(begin, end).text());
    return ODD.parseCSV(parts.join(''), delim).rows;
  }

  function table(header, rows, firstNo, rowNos) {
    return `<div class="grid-wrap"><table class="dgrid"><thead><tr><th class="rn">Ligne</th>${header.map((h, c) => `<th style="cursor:default">${ODD.esc(h || 'Colonne ' + (c + 1))}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr><td class="rn">${(rowNos ? rowNos[i] : firstNo + i).toLocaleString('fr-FR')}</td>${header.map((_, c) => `<td title="${ODD.esc(r[c])}">${ODD.esc(r[c])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  async function showPage(p) {
    const total = state.records - 1;
    const pages = Math.max(1, Math.ceil(total / PAGE));
    p = Math.max(0, Math.min(p, pages - 1)); state.page = p;
    const rows = await readRecords(1 + p * PAGE, PAGE);
    const view = app.querySelector('[data-view]');
    view.innerHTML = table(state.header, rows, 1 + p * PAGE) +
      `<div class="app-foot"><span>Lignes ${(p * PAGE + 1).toLocaleString('fr-FR')}–${Math.min(total, (p + 1) * PAGE).toLocaleString('fr-FR')} sur ${total.toLocaleString('fr-FR')}</span>
      <div class="pager"><button data-p="0" ${p === 0 ? 'disabled' : ''}>«</button><button data-p="${p - 1}" ${p === 0 ? 'disabled' : ''}>Préc.</button><span>Page ${(p + 1).toLocaleString('fr-FR')} sur ${pages.toLocaleString('fr-FR')}</span><button data-p="${p + 1}" ${p >= pages - 1 ? 'disabled' : ''}>Suiv.</button><button data-p="${pages - 1}" ${p >= pages - 1 ? 'disabled' : ''}>»</button></div></div>`;
    view.querySelector('.pager').onclick = (e) => { const b = e.target.closest('button'); if (b && !b.disabled) showPage(+b.dataset.p); };
  }

  async function search(q, col) {
    const { file, delim, bom } = state;
    const view = app.querySelector('[data-view]');
    view.innerHTML = '<div class="progress"><span></span></div><p class="app-facts" style="padding:0 16px 14px" data-st>Recherche…</p>';
    const bar = view.querySelector('.progress span'), st = view.querySelector('[data-st]');
    const ql = q.toLowerCase(); const matches = [], nos = [];
    let pos = bom, carry = '', rowNo = -1; const d = dec(); const token = state.token = {};
    while (pos < file.size) {
      if (state.token !== token) return;
      const buf = await file.slice(pos, pos + CHUNK).arrayBuffer();
      pos += buf.byteLength;
      let text = carry + d.decode(buf, { stream: pos < file.size });
      // cut at the last newline outside quotes
      let inQ = false, cut = -1;
      for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); if (c === 34) inQ = !inQ; else if (c === 10 && !inQ) cut = i; }
      if (pos >= file.size) cut = text.length - 1;
      carry = text.slice(cut + 1); text = text.slice(0, cut + 1);
      const rows = ODD.parseCSV(text, delim).rows;
      for (const r of rows) {
        rowNo++;
        if (rowNo === 0) continue;
        const hit = col >= 0 ? String(r[col] ?? '').toLowerCase().includes(ql) : r.some((v) => v.toLowerCase().includes(ql));
        if (hit) { matches.push(r); nos.push(rowNo); }
      }
      bar.style.width = (pos / file.size * 100).toFixed(1) + '%';
      st.textContent = `Recherche… ${matches.length.toLocaleString('fr-FR')} résultats pour l’instant`;
    }
    state.matches = matches;
    const shown = matches.slice(0, 1000);
    view.innerHTML = `<div class="app-bar"><span style="font-size:13.5px">${matches.length.toLocaleString('fr-FR')} ligne${matches.length === 1 ? '' : 's'} trouvée${matches.length === 1 ? '' : 's'} pour « ${ODD.esc(q)} »${matches.length > 1000 ? ' — affichage des 1 000 premières' : ''}</span>
      <button class="btn-line" data-dlm ${matches.length ? '' : 'disabled'}>Télécharger les résultats en CSV</button><button class="btn-line" data-back>Revenir à toutes les lignes</button></div>` + table(state.header, shown, 0, nos);
    view.querySelector('[data-dlm]').onclick = () => ODD.download(file.name.replace(/\.\w+$/, '') + '-resultats.csv', ODD.toCSV([state.header, ...matches]));
    view.querySelector('[data-back]').onclick = () => showPage(state.page || 0);
  }

  async function load(file) {
    if (state) state.cancel = true;
    state = { file };
    app.hidden = false;
    app.innerHTML = `<div class="app-card"><div class="app-head"><div><div class="app-file">${ODD.esc(file.name)}</div><div class="app-facts" data-facts>${ODD.fmtBytes(file.size)} · comptage des lignes…</div></div>
      <div class="app-actions"><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div class="progress"><span></span></div><div data-tools></div><div data-view></div></div>`;
    app.querySelector('[data-close]').onclick = () => { state.cancel = true; app.hidden = true; app.innerHTML = ''; };
    const first = await file.slice(0, 64 * 1024).text();
    state.delim = ODD.detectDelimiter(first.replace(/^﻿/, ''));
    const bar = app.querySelector('.progress span');
    const idx = await index(file, (f) => { bar.style.width = (f * 100).toFixed(1) + '%'; });
    if (!idx) return;
    Object.assign(state, idx);
    app.querySelector('.progress').remove();
    state.header = (await readRecords(0, 1))[0] || [];
    const total = state.records - 1;
    app.querySelector('[data-facts]').textContent = `${total.toLocaleString('fr-FR')} lignes · ${state.header.length} colonnes · séparateur : ${ODD.delimName(state.delim)} · ${ODD.fmtBytes(file.size)}`;
    const tools = app.querySelector('[data-tools]');
    tools.innerHTML = `<div class="app-bar"><label>Aller à la ligne <input type="number" min="1" max="${total}" style="width:120px" data-goto></label>
      <input type="search" placeholder="Chercher dans tout le fichier…" data-q><select data-col><option value="-1">Toutes les colonnes</option>${state.header.map((h, i) => `<option value="${i}">${ODD.esc(h || 'Colonne ' + (i + 1))}</option>`).join('')}</select>
      <button class="btn-line" data-go>Chercher</button></div>`;
    tools.querySelector('[data-goto]').addEventListener('change', (e) => { const n = Math.max(1, Math.min(total, +e.target.value || 1)); showPage(Math.floor((n - 1) / PAGE)); });
    const run = () => { const q = tools.querySelector('[data-q]').value.trim(); if (q) search(q, +tools.querySelector('[data-col]').value); else showPage(state.page || 0); };
    tools.querySelector('[data-go]').onclick = run;
    tools.querySelector('[data-q]').addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
    showPage(0);
  }

  ODD.bindDrop(document.querySelector('[data-drop]'), load);
})();
