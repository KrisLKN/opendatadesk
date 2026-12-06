(function () {
  const app = document.querySelector('[data-app]');
  const zone = document.querySelector('[data-drop]');
  const input = zone.querySelector('input');
  const note = document.querySelector('[data-mode-note]');
  const sub = zone.querySelector('.dz-sub');
  let mode = 'x2c';
  const MAX = 10 * 1024 * 1024;

  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    if (mode === 'x2c') { input.accept = '.xlsx,.xlsm,.xls,.xlsb,.ods'; sub.textContent = 'Déposez un classeur .xlsx, .xlsm, .xls, .xlsb ou .ods'; note.textContent = 'Excel .xlsx, .xlsm, .xls ou .xlsb, ou OpenDocument .ods, jusqu’à 10 Mo. Les macros ne sont jamais exécutées.'; }
    else { input.accept = '.csv,.tsv,.txt'; sub.textContent = 'Déposez un fichier .csv ou .tsv'; note.textContent = 'CSV ou TSV, jusqu’à 10 Mo. Les codes avec zéros en tête et les longs identifiants restent du texte.'; }
    app.hidden = true; app.innerHTML = '';
  }));

  function err(msg) { app.hidden = false; app.innerHTML = `<div class="app-card"><p class="err">${ODD.esc(msg)}</p></div>`; }

  function excelToCsv(file, wb) {
    const base = file.name.replace(/\.\w+$/, '');
    const sheets = wb.SheetNames.map((n, i) => {
      const ws = wb.Sheets[n]; const ref = ws['!ref'];
      const r = ref ? XLSX.utils.decode_range(ref) : null;
      const hidden = wb.Workbook && wb.Workbook.Sheets && wb.Workbook.Sheets[i] && wb.Workbook.Sheets[i].Hidden;
      return { name: n, ws, rows: r ? r.e.r - r.s.r + 1 : 0, cols: r ? r.e.c - r.s.c + 1 : 0, hidden: !!hidden };
    }).filter((s) => s.rows > 0);
    if (!sheets.length) return err('Aucune feuille de ce classeur ne contient de données.');
    app.hidden = false;
    app.innerHTML = `<div class="app-card">
      <div class="app-head"><div><div class="app-file">${ODD.esc(file.name)}</div><div class="app-facts">${sheets.length} feuille${sheets.length > 1 ? 's' : ''} avec données · ${ODD.fmtBytes(file.size)}</div></div>
      <div class="app-actions"><button class="btn-dark" data-all>Tout télécharger en CSV</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div class="app-bar">
        <label>Séparateur <select data-delim><option value=",">Virgule ,</option><option value=";">Point-virgule ;</option><option value="\t">Tabulation</option></select></label>
        <label><input type="checkbox" data-fmt checked> Garder le format des nombres</label>
        <label><input type="checkbox" data-iso> Dates ISO 8601</label>
        <label><input type="checkbox" data-bom> Ajouter le BOM</label>
        <label>Aperçu <select data-pv>${sheets.map((s, i) => `<option value="${i}">${ODD.esc(s.name)}</option>`).join('')}</select></label>
      </div>
      <pre class="preview" data-preview></pre>
      <div class="sheet-list">${sheets.map((s, i) => `<div class="sheet-row"><span>${ODD.esc(s.name)}<small>${s.rows.toLocaleString('fr-FR')} lignes × ${s.cols} colonnes${s.hidden ? ' · feuille masquée' : ''}</small></span><button class="btn-line" data-one="${i}">Télécharger le CSV</button></div>`).join('')}</div></div>`;
    const opts = () => ({ FS: app.querySelector('[data-delim]').value, rawNumbers: !app.querySelector('[data-fmt]').checked, iso: app.querySelector('[data-iso]').checked, bom: app.querySelector('[data-bom]').checked });
    function csvOf(s) {
      const o = opts();
      let ws = s.ws;
      if (o.iso) {
        ws = Object.assign({}, ws);
        for (const k of Object.keys(ws)) { const c = ws[k]; if (k[0] !== '!' && c && c.t === 'd' && c.v instanceof Date) ws[k] = Object.assign({}, c, { w: c.v.toISOString().slice(0, 10) }); }
      }
      const out = XLSX.utils.sheet_to_csv(ws, { FS: o.FS, rawNumbers: o.rawNumbers, blankrows: false });
      return (o.bom ? '﻿' : '') + out;
    }
    const preview = () => { const s = sheets[+app.querySelector('[data-pv]').value]; app.querySelector('[data-preview]').textContent = csvOf(s).replace(/^﻿/, '').split('\n').slice(0, 15).join('\n'); };
    app.querySelector('.app-bar').addEventListener('change', preview);
    const dl = (s) => ODD.download(`${base}-${s.name.replace(/[^\w-]+/g, '_')}.csv`, csvOf(s));
    app.querySelectorAll('[data-one]').forEach((b) => b.onclick = () => dl(sheets[+b.dataset.one]));
    app.querySelector('[data-all]').onclick = () => sheets.forEach((s, i) => setTimeout(() => dl(s), i * 300));
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
    preview();
  }

  function csvToExcel(file, text) {
    const { rows, delimiter } = ODD.parseCSV(text);
    if (!rows.length) return err('Ce fichier semble vide.');
    const aoa = rows.map((r, i) => i === 0 ? r : r.map((v) => {
      const keepText = /^0\d+/.test(v) || /^\d{16,}$/.test(v) || /^\+/.test(v);
      return !keepText && ODD.isNum(v) && !/%$/.test(v) ? ODD.toNum(v) : v;
    }));
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Feuille1');
    app.hidden = false;
    app.innerHTML = `<div class="app-card"><div class="app-head"><div><div class="app-file">${ODD.esc(file.name)}</div><div class="app-facts">${(rows.length - 1).toLocaleString('fr-FR')} lignes · ${rows[0].length} colonnes · séparateur : ${ODD.delimName(delimiter)}</div></div>
      <div class="app-actions"><button class="btn-dark" data-x>Télécharger le .xlsx</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <pre class="preview">${ODD.esc(rows.slice(0, 15).map((r) => r.join(' | ')).join('\n'))}</pre></div>`;
    app.querySelector('[data-x]').onclick = () => ODD.download(file.name.replace(/\.\w+$/, '') + '.xlsx', new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
  }

  ODD.bindDrop(zone, (file) => {
    if (file.size > MAX) return err(`${file.name} fait ${ODD.fmtBytes(file.size)}, au-delà de la limite de 10 Mo.`);
    if (mode === 'x2c') {
      file.arrayBuffer().then((buf) => { try { excelToCsv(file, XLSX.read(buf, { type: 'array', cellDates: true, cellNF: true })); } catch (e) { err('Impossible de lire ce classeur : ' + e.message); } });
    } else file.text().then((t) => csvToExcel(file, t));
  });
})();
