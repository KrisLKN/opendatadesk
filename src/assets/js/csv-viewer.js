(function () {
  const app = document.querySelector('[data-app]');
  const MAX = 50 * 1024 * 1024;

  function show(name, size, text, sourceFile) {
    const { rows, delimiter } = ODD.parseCSV(text);
    if (!rows.length) { app.hidden = false; app.innerHTML = '<div class="app-card"><p class="err">Ce fichier semble vide.</p></div>'; return; }
    const header = rows[0];
    const width = Math.max(...rows.map((r) => r.length));
    while (header.length < width) header.push('');
    const body = rows.slice(1);
    app.hidden = false;
    app.innerHTML = `<div class="app-card">
      <div class="app-head"><div><div class="app-file">${ODD.esc(name)}</div>
      <div class="app-facts">${body.length.toLocaleString('fr-FR')} lignes · ${width} colonnes · séparateur : ${ODD.delimName(delimiter)} · ${ODD.fmtBytes(size)}</div></div>
      <div class="app-actions"><button class="btn-line" data-dl>Télécharger les lignes affichées</button><button class="btn-dark" data-ws>Analyser dans l’espace</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div data-grid></div></div>`;
    const g = ODD.grid(app.querySelector('[data-grid]'), header, body);
    app.querySelector('[data-dl]').onclick = () => ODD.download(name.replace(/\.(csv|tsv|txt)$/i, '') + '-view.csv', ODD.toCSV([header, ...g.getView()]));
    app.querySelector('[data-ws]').onclick = () => ODD.openInWorkspace(sourceFile || new File([text], name, { type: 'text/csv' }));
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
    app.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function load(file) {
    if (file.size > MAX) {
      app.hidden = false;
      app.innerHTML = `<div class="app-card"><p class="err">${ODD.esc(file.name)} fait ${ODD.fmtBytes(file.size)} — au-delà de la limite de 50 Mo de cette visionneuse. Ouvrez-le dans la <a href="${ODD.root}tools/large-csv-viewer/">visionneuse de gros CSV</a>, sans limite de taille.</p></div>`;
      return;
    }
    file.text().then((t) => show(file.name, file.size, t, file));
  }

  ODD.bindDrop(document.querySelector('[data-drop]'), load);
  document.querySelector('[data-sample]').onclick = () => {
    const text = ODD.toCSV(ODD.sampleOrders());
    show('exemple-commandes-boutique.csv', new Blob([text]).size, text);
  };
  const box = document.querySelector('[data-paste-box]');
  document.querySelector('[data-paste]').onclick = () => { box.hidden = !box.hidden; if (!box.hidden) box.querySelector('textarea').focus(); };
  document.querySelector('[data-paste-go]').onclick = () => {
    const t = box.querySelector('textarea').value;
    if (t.trim()) show('texte-colle.csv', new Blob([t]).size, t);
  };
})();
