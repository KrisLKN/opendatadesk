(function () {
  const app = document.querySelector('[data-app]');
  const MAX = 20 * 1024 * 1024;

  function sheetRows(ws) {
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '', blankrows: false, dateNF: 'yyyy-mm-dd' });
    const width = rows.reduce((m, r) => Math.max(m, r.length), 0);
    rows.forEach((r) => { while (r.length < width) r.push(''); });
    return rows;
  }

  function show(name, size, wb) {
    const sheets = wb.SheetNames.map((n) => ({ name: n, rows: sheetRows(wb.Sheets[n]) })).filter((s) => s.rows.length);
    app.hidden = false;
    if (!sheets.length) { app.innerHTML = '<div class="app-card"><p class="err">Aucune feuille de ce classeur ne contient de données.</p></div>'; return; }
    app.innerHTML = `<div class="app-card">
      <div class="app-head"><div><div class="app-file">${ODD.esc(name)}</div><div class="app-facts" data-facts></div></div>
      <div class="app-actions"><button class="btn-line" data-dl>Télécharger la feuille en CSV</button><button class="btn-dark" data-ws>Analyser dans l’espace</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div class="tabs" role="tablist">${sheets.map((s, i) => `<button role="tab" data-i="${i}" class="${i ? '' : 'on'}">${ODD.esc(s.name)}</button>`).join('')}</div>
      <div data-grid></div></div>`;
    let cur = 0, g;
    function open(i) {
      cur = i;
      app.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
      const s = sheets[i];
      app.querySelector('[data-facts]').textContent = `${sheets.length} feuille${sheets.length > 1 ? 's' : ''} · ${ODD.fmtBytes(size)} · “${s.name}”: ${(s.rows.length - 1).toLocaleString('fr-FR')} lignes × ${s.rows[0].length} colonnes`;
      g = ODD.grid(app.querySelector('[data-grid]'), s.rows[0], s.rows.slice(1));
    }
    app.querySelector('.tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); };
    app.querySelector('[data-dl]').onclick = () => { const s = sheets[cur]; ODD.download(name.replace(/\.\w+$/, '') + '-' + s.name.replace(/[^\w-]+/g, '_') + '.csv', ODD.toCSV([s.rows[0], ...g.getView()])); };
    app.querySelector('[data-ws]').onclick = () => { const s = sheets[cur]; ODD.openInWorkspace(new File([ODD.toCSV(s.rows)], name.replace(/\.\w+$/, '') + ' - ' + s.name + '.csv', { type: 'text/csv' })); };
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
    open(0);
    app.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function load(file) {
    app.hidden = false;
    if (file.size > MAX) { app.innerHTML = `<div class="app-card"><p class="err">${ODD.esc(file.name)} fait ${ODD.fmtBytes(file.size)}, au-delà de la limite de 20 Mo.</p></div>`; return; }
    app.innerHTML = '<div class="app-card"><p class="app-facts" style="padding:14px 16px">Lecture du classeur…</p></div>';
    file.arrayBuffer().then((buf) => {
      try { show(file.name, file.size, XLSX.read(buf, { type: 'array', cellDates: true })); }
      catch (e) { app.innerHTML = `<div class="app-card"><p class="err">Impossible de lire ce classeur : ${ODD.esc(e.message)}</p></div>`; }
    });
  }

  ODD.bindDrop(document.querySelector('[data-drop]'), load);
  document.querySelector('[data-sample]').onclick = () => {
    const orders = ODD.sampleOrders();
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(orders.map((r, i) => i ? r.map((v, c) => (c >= 5 && c <= 7) ? +v : v) : r)), 'Commandes');
    const cats = {};
    orders.slice(1).forEach((r) => { cats[r[4]] = (cats[r[4]] || 0) + +r[7]; });
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['categorie', 'chiffre_affaires'], ...Object.entries(cats).map(([k, v]) => [k, Math.round(v * 100) / 100])]), 'Par catégorie');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['magasin', 'ville', 'ouverture', 'effectif'], ['Nord', 'Porto', '2019-04-01', 6], ['Centre', 'Lisbonne', '2016-09-15', 11], ['Côte', 'Faro', '2022-05-20', 4]]), 'Magasins');
    const buf = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
    show('exemple-classeur-boutique.xlsx', buf.byteLength, XLSX.read(buf, { type: 'array', cellDates: true }));
  };
})();
