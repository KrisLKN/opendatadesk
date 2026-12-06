(function () {
  const app = document.querySelector('[data-app]');
  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12, janv: 1, fév: 2, fev: 2, févr: 2, mars: 3, avr: 4, avri: 4, mai: 5, juin: 6, juil: 7, aoû: 8, aou: 8, août: 8, déc: 12 };
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (y, m, d) => (m >= 1 && m <= 12 && d >= 1 && d <= 31) ? `${y < 100 ? 2000 + y : y}-${pad(m)}-${pad(d)}` : null;

  function parseDate(v, dayFirst) {
    const s = v.trim(); let m;
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T].*)?$/))) return iso(+m[1], +m[2], +m[3]);
    if ((m = s.match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{2,4})$/))) return dayFirst ? iso(+m[3], +m[2], +m[1]) : iso(+m[3], +m[1], +m[2]);
    const mon = (w) => MONTHS[w.slice(0, 4).toLowerCase()] || MONTHS[w.slice(0, 3).toLowerCase()];
    if ((m = s.match(/^(\d{1,2})\s+([A-Za-zÀ-ÿ]{3,9})\.?,?\s+(\d{4})$/)) && mon(m[2])) return iso(+m[3], mon(m[2]), +m[1]);
    if ((m = s.match(/^([A-Za-zÀ-ÿ]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/)) && mon(m[1])) return iso(+m[3], mon(m[1]), +m[2]);
    return null;
  }
  const cleanNum = (v) => { const s = v.replace(/[\s$€£¥]|(?<=\d),(?=\d{3}\b)/g, ''); return /^[-+]?\d*\.?\d+$/.test(s) ? s : null; };

  function clean(header, rows, o) {
    const log = [];
    let H = header.slice(), R = rows.map((r) => H.map((_, i) => r[i] == null ? '' : String(r[i])));
    if (o.trim) { let n = 0; H = H.map((h) => h.replace(/\s+/g, ' ').trim()); R.forEach((r) => r.forEach((v, i) => { const t = v.replace(/[ \t ]+/g, ' ').trim(); if (t !== v) { r[i] = t; n++; } })); log.push(`Espaces supprimés dans ${n.toLocaleString('fr-FR')} cellules`); }
    if (o.emptyRows) { const b = R.length; R = R.filter((r) => r.some((v) => v.trim() !== '')); log.push(`${(b - R.length).toLocaleString('fr-FR')} lignes vides supprimées`); }
    if (o.emptyCols) { const keep = H.map((h, i) => h.trim() !== '' || R.some((r) => r[i].trim() !== '')); const gone = keep.filter((k) => !k).length; H = H.filter((_, i) => keep[i]); R = R.map((r) => r.filter((_, i) => keep[i])); log.push(`${gone} colonnes vides supprimées`); }
    if (o.dupes) { const seen = new Set(), b = R.length; R = R.filter((r) => { const k = JSON.stringify(r.map((v) => v.trim())); if (seen.has(k)) return false; seen.add(k); return true; }); log.push(`${(b - R.length).toLocaleString('fr-FR')} doublons supprimés`); }
    if (o.dates) {
      let n = 0;
      H.forEach((_, i) => {
        const filled = R.filter((r) => r[i] !== '');
        if (!filled.length) return;
        const ok = filled.filter((r) => parseDate(r[i], o.dayFirst)).length;
        if (ok / filled.length < 0.8) return;
        R.forEach((r) => { if (r[i] === '') return; const d = parseDate(r[i], o.dayFirst); if (d && d !== r[i]) { r[i] = d; n++; } });
      });
      log.push(`${n.toLocaleString('fr-FR')} dates uniformisées au format AAAA-MM-JJ`);
    }
    if (o.nums) {
      let n = 0;
      H.forEach((_, i) => {
        const filled = R.filter((r) => r[i] !== '');
        if (!filled.length || filled.some((r) => /^0\d/.test(r[i].trim()))) return;
        const ok = filled.filter((r) => cleanNum(r[i]) !== null).length;
        if (ok / filled.length < 0.9) return;
        R.forEach((r) => { const c = r[i] === '' ? null : cleanNum(r[i]); if (c !== null && c !== r[i]) { r[i] = c; n++; } });
      });
      log.push(`${n.toLocaleString('fr-FR')} nombres nettoyés (symboles et séparateurs retirés)`);
    }
    if (o.caseFix !== 'none') {
      let n = 0;
      H.forEach((_, i) => {
        const filled = R.filter((r) => r[i] !== '');
        if (!filled.length || filled.some((r) => /\d/.test(r[i]) || r[i].includes('@'))) return;
        R.forEach((r) => { const v = r[i]; const t = o.caseFix === 'title' ? v.toLowerCase().replace(/(^|[\s\-'])\p{L}/gu, (m) => m.toUpperCase()) : o.caseFix === 'lower' ? v.toLowerCase() : v.toUpperCase(); if (t !== v) { r[i] = t; n++; } });
      });
      log.push(`Casse modifiée dans ${n.toLocaleString('fr-FR')} cellules de texte`);
    }
    if (o.headers) { const used = {}; H = H.map((h, i) => { let k = (h || 'colonne_' + (i + 1)).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '_').replace(/^_|_$/g, '') || 'colonne_' + (i + 1); if (used[k]) k += '_' + (++used[k]); else used[k] = 1; return k; }); log.push('En-têtes renommés au format snake_case'); }
    return { H, R, log };
  }

  function show(name, header, rows) {
    app.hidden = false;
    app.innerHTML = `<div class="app-card">
      <div class="app-head"><div><div class="app-file">${ODD.esc(name)}</div><div class="app-facts" data-facts></div></div>
      <div class="app-actions"><button class="btn-line" data-x>Télécharger le .xlsx</button><button class="btn-dark" data-c>Télécharger le CSV propre</button><button class="btn-line" data-close aria-label="Fermer le fichier">✕</button></div></div>
      <div class="ops">
        <label><input type="checkbox" data-o="trim" checked><span>Supprimer les espaces<small>Espaces en début, en fin et doublés</small></span></label>
        <label><input type="checkbox" data-o="dupes" checked><span>Supprimer les doublons<small>Garde la première des lignes identiques</small></span></label>
        <label><input type="checkbox" data-o="emptyRows" checked><span>Supprimer les lignes vides</span></label>
        <label><input type="checkbox" data-o="emptyCols" checked><span>Supprimer les colonnes vides</span></label>
        <label><input type="checkbox" data-o="dates" checked><span>Uniformiser les dates (AAAA-MM-JJ)<small><select data-o="dayFirst"><option value="1">Dates avec / : jour d’abord (31/12/2026)</option><option value="0">Dates avec / : mois d’abord (12/31/2026)</option></select></small></span></label>
        <label><input type="checkbox" data-o="nums" checked><span>Nettoyer les nombres<small>Retire symboles monétaires et séparateurs de milliers</small></span></label>
        <label><span>Casse des colonnes de texte <select data-o="caseFix"><option value="none">Ne rien changer</option><option value="title">Majuscule Initiale</option><option value="lower">minuscules</option><option value="upper">MAJUSCULES</option></select></span></label>
        <label><input type="checkbox" data-o="headers"><span>Renommer les en-têtes en snake_case</span></label>
      </div>
      <ul class="log" data-log></ul><div data-grid></div></div>`;
    let result;
    const opts = () => { const o = {}; app.querySelectorAll('[data-o]').forEach((el) => { o[el.dataset.o] = el.type === 'checkbox' ? el.checked : el.dataset.o === 'dayFirst' ? el.value === '1' : el.value; }); return o; };
    const run = () => {
      result = clean(header, rows, opts());
      app.querySelector('[data-log]').innerHTML = result.log.map((l) => `<li>✓ ${ODD.esc(l)}</li>`).join('');
      app.querySelector('[data-facts]').textContent = `${rows.length.toLocaleString('fr-FR')} lignes en entrée → ${result.R.length.toLocaleString('fr-FR')} en sortie · ${result.H.length} colonnes`;
      ODD.grid(app.querySelector('[data-grid]'), result.H, result.R);
    };
    app.querySelector('.ops').addEventListener('change', run);
    const base = name.replace(/\.\w+$/, '');
    app.querySelector('[data-c]').onclick = () => ODD.download(base + '-propre.csv', ODD.toCSV([result.H, ...result.R]));
    app.querySelector('[data-x]').onclick = () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([result.H, ...result.R]), 'Propre'); ODD.download(base + '-propre.xlsx', new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })])); };
    app.querySelector('[data-close]').onclick = () => { app.hidden = true; app.innerHTML = ''; };
    run();
    app.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function load(file) {
    if (file.size > 50 * 1024 * 1024) { app.hidden = false; app.innerHTML = '<div class="app-card"><p class="err">Seuls les fichiers jusqu’à 50 Mo peuvent être nettoyés ici. Découpez-le d’abord avec l’outil ci-dessous.</p></div>'; return; }
    let rows;
    if (/\.(xlsx|xls|ods)$/i.test(file.name)) {
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: false });
      const sh = wb.SheetNames.map((n) => XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' })).find((r) => r.length) || [];
      rows = sh;
    } else rows = ODD.parseCSV(await file.text()).rows;
    if (!rows.length) return;
    show(file.name, rows[0], rows.slice(1));
  }
  ODD.bindDrop(document.querySelector('[data-drop]'), load);

  document.querySelector('[data-sample]').onclick = () => {
    const h = ['  Client ', 'E-mail', 'Date d’inscription', 'Montant', 'Code postal', ''];
    const r = [
      ['ana  silva', 'ana@example.com', '03/04/2026', '$1,250.00', '02116', ''], ['BEN OKAFOR ', 'ben@example.com', '2026-04-05', '980', '10001', ''],
      ['ana  silva', 'ana@example.com', '03/04/2026', '$1,250.00', '02116', ''], ['', '', '', '', '', ''], ['chloe martin', ' chloe@example.com', '7 Apr 2026', '€ 2 300', '75001', ''],
      ['dev patel', 'dev@example.com', 'April 9, 2026', '1,040.50', '94105', ''], ['Eva Novak', 'eva@example.com', '10.04.2026', '615', '00120', ''],
    ];
    show('exemple-desordonne.csv', h, r);
  };

  /* split */
  const sMsg = document.querySelector('[data-split-msg]');
  document.querySelector('[data-split-file]').addEventListener('change', async (e) => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    const n = Math.max(1, +document.querySelector('[data-split-n]').value || 10000);
    sMsg.textContent = 'Découpage…';
    const { rows, delimiter } = ODD.parseCSV(await f.text());
    const head = rows[0], body = rows.slice(1), parts = Math.ceil(body.length / n);
    const base = f.name.replace(/\.\w+$/, '');
    for (let p = 0; p < parts; p++) {
      const chunk = [head, ...body.slice(p * n, p * n + n)];
      setTimeout(() => ODD.download(`${base}-partie${String(p + 1).padStart(3, '0')}.csv`, ODD.toCSV(chunk, delimiter)), p * 350);
    }
    sMsg.textContent = `${body.length.toLocaleString('fr-FR')} lignes → ${parts} fichier${parts === 1 ? '' : 's'} (votre navigateur peut demander d’autoriser plusieurs téléchargements).`;
  });

  /* merge */
  const mMsg = document.querySelector('[data-merge-msg]');
  document.querySelector('[data-merge-files]').addEventListener('change', async (e) => {
    const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
    const addSrc = document.querySelector('[data-merge-src]').checked;
    const cols = [], idx = new Map(), out = [];
    for (const f of files) {
      const { rows } = ODD.parseCSV(await f.text()); if (!rows.length) continue;
      const h = rows[0].map((x) => x.trim());
      h.forEach((c) => { const k = c.toLowerCase(); if (!idx.has(k)) { idx.set(k, cols.length); cols.push(c); } });
      rows.slice(1).forEach((r) => { const o = []; h.forEach((c, i) => { o[idx.get(c.toLowerCase())] = r[i]; }); out.push({ o, src: f.name }); });
    }
    const header = addSrc ? [...cols, 'fichier_source'] : cols;
    const merged = out.map(({ o, src }) => { const r = cols.map((_, i) => o[i] ?? ''); if (addSrc) r.push(src); return r; });
    mMsg.textContent = `${files.length} fichiers → ${merged.length.toLocaleString('fr-FR')} lignes, ${cols.length} colonnes.`;
    show('fusion.csv', header, merged);
  });
})();
