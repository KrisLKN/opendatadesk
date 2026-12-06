/* Workspace: profiles a table entirely in the browser and lays the results
   out as a printable report. Every figure says how it was computed. */
(function () {
  const out = document.querySelector('[data-ws]');
  const MAX_ROWS = 500000;
  let prof = {};
  try { prof = JSON.parse(localStorage.getItem('odd-profile')) || {}; } catch { prof = {}; }
  const brand = prof.brand && (prof.brand.name || prof.brand.logo) ? prof.brand : null;
  const ACCENT = (brand && /^#[0-9a-f]{6}$/i.test(brand.color || '')) ? brand.color : '#2563eb';
  const params0 = new URLSearchParams(location.search);
  if (!prof.done && !params0.get('sample') && !params0.get('from') && !params0.get('skip') && !location.hash) {
    location.replace(ODD.root + 'onboarding/');
    return;
  }
  if (params0.get('skip')) { prof.done = true; try { localStorage.setItem('odd-profile', JSON.stringify(prof)); } catch { /* ignore */ } }
  const setup = document.querySelector('[data-setup]');
  if (setup) setup.innerHTML = (brand ? `Les rapports portent la marque <strong>${ODD.esc(brand.name || 'votre marque')}</strong>. ` : '') + `<a href="${ODD.root}onboarding/">${prof.intent ? 'Modifier votre configuration' : 'Configurer votre espace'}</a>`;

  /* ---------- samples (made up, generated here) ---------- */
  function days(n, start = Date.UTC(2026, 3, 2)) { return Array.from({ length: n }, (_, i) => new Date(start + i * 864e5).toISOString().slice(0, 10)); }
  const SAMPLES = {
    traffic: () => { const r = ODD.rand(3); return [['date', 'visites', 'pages_vues', 'inscriptions', 'pages_par_visite'], ...days(90).map((d, i) => { const v = Math.round(290 + i * 1.6 + r() * 60 - (new Date(d).getUTCDay() % 6 === 0 ? 70 : 0)); const pv = Math.round(v * (20 + r() * 3)); return [d, v, pv, Math.round(v * (0.04 + r() * 0.012)), +(pv / v / 2.5).toFixed(2)]; })]; },
    shop: () => ODD.sampleOrders(),
    saas: () => { const r = ODD.rand(11); let mrr = 18000, cust = 210; return [['mois', 'revenu_mensuel', 'clients', 'nouveaux_clients', 'resiliations', 'part_offre_pro_pct'], ...Array.from({ length: 24 }, (_, i) => { const nw = 12 + Math.round(r() * 14 + i / 2), ch = 3 + Math.round(r() * 6); cust += nw - ch; mrr = Math.round(cust * (85 + i * 0.9 + r() * 4)); return [`${2025 + Math.floor(i / 12)}-${String(i % 12 + 1).padStart(2, '0')}`, mrr, cust, nw, ch, +(28 + i * 0.6 + r() * 3).toFixed(1)]; })]; },
    survey: () => { const r = ODD.rand(5), ages = ['18-24', '25-34', '35-44', '45-54', '55+'], ch = ['Web', 'Appli', 'Magasin'], cm = ['Livraison rapide', 'Trop cher', 'Super service client', 'Articles difficiles à trouver', 'J’adore la qualité', 'Paiement trop lent', 'J’achèterai à nouveau', '']; return [['repondant', 'tranche_age', 'canal', 'satisfaction_1_5', 'recommandation_0_10', 'commentaire'], ...Array.from({ length: 180 }, (_, i) => { const s = Math.min(5, Math.max(1, Math.round(2.4 + r() * 3))); return ['R' + (1000 + i), ages[Math.floor(r() * 5)], ch[Math.floor(r() * 3)], s, Math.min(10, Math.max(0, Math.round(s * 2 - 1 + r() * 3))), cm[Math.floor(r() * cm.length)]]; })]; },
    ads: () => { const r = ODD.rand(9), camps = ['Soldes de printemps', 'Marque', 'Reciblage', 'Nouvelle gamme', 'Déstockage'], chs = ['Recherche', 'Réseaux sociaux', 'Vidéo', 'Display']; const rows = [['campagne', 'canal', 'depense', 'impressions', 'clics', 'conversions', 'chiffre_affaires']]; camps.forEach((c) => chs.forEach((h) => { const sp = Math.round(400 + r() * 3600), im = Math.round(sp * (80 + r() * 200)), cl = Math.round(im * (0.006 + r() * 0.03)), cv = Math.round(cl * (0.01 + r() * 0.06)); rows.push([c, h, sp, im, cl, cv, Math.round(cv * (40 + r() * 60))]); })); return rows; },
    sessions: () => { const r = ODD.rand(13), src = ['naturel', 'direct', 'referent', 'reseaux_sociaux', 'email']; const rows = [['date', 'source', 'sessions', 'sessions_engagees', 'taux_rebond_pct', 'duree_moy_secondes']]; days(60).forEach((d) => src.forEach((s, k) => { const se = Math.round((420 - k * 70) * (0.8 + r() * 0.5)); rows.push([d, s, se, Math.round(se * (0.5 + r() * 0.3)), +(30 + r() * 35).toFixed(1), Math.round(60 + r() * 180)]); })); return rows; },
  };
  const SAMPLE_NAMES = { traffic: 'trafic-web-90-derniers-jours.csv', shop: 'commandes-boutique.csv', saas: 'indicateurs-abonnements.csv', survey: 'reponses-enquete.csv', ads: 'campagnes-pub.csv', sessions: 'sessions-site.csv' };

  /* ---------- reading files ---------- */
  async function readFile(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (['xlsx', 'xls', 'xlsm', 'xlsb', 'ods'].includes(ext)) {
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
      const sheets = wb.SheetNames.map((n) => ({ name: n, rows: XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '', blankrows: false }) })).filter((s) => s.rows.length > 1);
      if (!sheets.length) throw new Error('Aucune feuille de ce classeur ne contient de données.');
      return { sheets };
    }
    const text = await file.text();
    if (ext === 'json' || /^\s*[\[{]/.test(text)) {
      let data = JSON.parse(text);
      if (!Array.isArray(data)) data = Object.values(data).find(Array.isArray) || [data];
      const keys = [...new Set(data.flatMap((o) => (o && typeof o === 'object') ? Object.keys(o) : []))];
      return { sheets: [{ name: 'data', rows: [keys, ...data.map((o) => keys.map((k) => { const v = o[k]; return v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : v; }))] }] };
    }
    return { sheets: [{ name: 'data', rows: ODD.parseCSV(text).rows }] };
  }

  /* ---------- profiling ---------- */
  const isDateStr = (v) => /^\d{4}-\d{2}(-\d{2})?([ T]\d{2}:\d{2}(:\d{2})?)?/.test(v) || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(v);
  function toDate(v) { if (v instanceof Date) return v; const s = String(v); if (/^\d{4}-\d{2}$/.test(s)) return new Date(s + '-01T00:00:00Z'); const d = new Date(s.length === 10 && s[4] === '-' ? s + 'T00:00:00Z' : s); return isNaN(d) ? null : d; }
  function quant(sorted, q) { const p = (sorted.length - 1) * q, lo = Math.floor(p), hi = Math.ceil(p); return sorted[lo] + (sorted[hi] - sorted[lo]) * (p - lo); }

  function profile(header, rows) {
    return header.map((name, c) => {
      const vals = rows.map((r) => r[c]);
      const filled = vals.filter((v) => v !== '' && v != null);
      const empty = vals.length - filled.length;
      const numLike = filled.filter((v) => typeof v === 'number' || ODD.isNum(v));
      const dateLike = filled.filter((v) => v instanceof Date || (typeof v === 'string' && isDateStr(v)));
      const codeLike = filled.some((v) => typeof v === 'string' && /^0\d+$/.test(v));
      const base = { name: name === '' ? 'Colonne ' + (c + 1) : String(name), index: c, count: vals.length, filled: filled.length, empty };
      if (filled.length && dateLike.length / filled.length > 0.9) {
        const ds = dateLike.map(toDate).filter(Boolean).sort((a, b) => a - b);
        return { ...base, type: 'date', min: ds[0], max: ds[ds.length - 1], distinct: new Set(ds.map((d) => +d)).size };
      }
      if (filled.length && numLike.length / filled.length > 0.9 && !codeLike) {
        const ns = numLike.map(ODD.toNum).filter((n) => isFinite(n));
        const sorted = [...ns].sort((a, b) => a - b);
        const sum = ns.reduce((a, b) => a + b, 0), mean = sum / ns.length;
        const sd = Math.sqrt(ns.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, ns.length - 1));
        const q1 = quant(sorted, 0.25), q3 = quant(sorted, 0.75), iqr = q3 - q1;
        const outliers = ns.filter((n) => n < q1 - 1.5 * iqr || n > q3 + 1.5 * iqr).length;
        const series = vals.map((v) => (v === '' || v == null) ? NaN : ODD.toNum(v));
        return { ...base, type: 'number', sum, mean, median: quant(sorted, 0.5), min: sorted[0], max: sorted[sorted.length - 1], sd, q1, q3, outliers, series, distinct: new Set(ns).size };
      }
      const counts = new Map();
      filled.forEach((v) => counts.set(String(v), (counts.get(String(v)) || 0) + 1));
      const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
      const avgLen = filled.reduce((a, v) => a + String(v).length, 0) / (filled.length || 1);
      return { ...base, type: 'text', distinct: counts.size, top, avgLen };
    });
  }

  function corr(a, b) {
    let n = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (let i = 0; i < a.length; i++) { const x = a[i], y = b[i]; if (!isFinite(x) || !isFinite(y)) continue; n++; sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y; }
    if (n < 3) return NaN;
    const d = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
    return d ? (n * sxy - sx * sy) / d : NaN;
  }

  /* ---------- charts (SVG) ---------- */
  function lineChart(points, label) {
    if (points.length < 2) return '<p class="r-sub">Pas assez de points pour tracer une courbe.</p>';
    const W = 700, H = 275, x0 = 60, x1 = 670, yT = 15, yB = 245;
    const ys = points.map((p) => p[1]); let lo = Math.min(...ys), hi = Math.max(...ys);
    if (lo === hi) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
    const X = (i) => x0 + (i * (x1 - x0)) / (points.length - 1), Y = (v) => yB - ((v - lo) / (hi - lo)) * (yB - yT);
    const ticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4);
    const pts = points.map((p, i) => `${X(i).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const every = Math.max(1, Math.ceil(points.length / 7));
    const best = ys.indexOf(Math.max(...ys));
    return `<svg class="report-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ODD.esc(label)}"><g class="axis">
      ${ticks.map((t) => `<line x1="${x0}" x2="${x1}" y1="${Y(t)}" y2="${Y(t)}" stroke="#eceef1"/><text x="${x0 - 8}" y="${Y(t) + 4}" text-anchor="end">${ODD.fmtNum(t, Math.abs(hi) < 10 ? 2 : 0)}</text>`).join('')}
      ${points.map((p, i) => i % every === 0 ? `<text x="${X(i)}" y="${yB + 20}" text-anchor="middle">${ODD.esc(p[0])}</text>` : '').join('')}</g>
      <polygon points="${X(0)},${yB} ${pts} ${X(points.length - 1)},${yB}" fill="${ACCENT}" fill-opacity="0.1"/>
      <polyline points="${pts}" fill="none" stroke="${ACCENT}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="${X(best)}" cy="${Y(ys[best])}" r="4.5" fill="#fff" stroke="${ACCENT}" stroke-width="2"/>
      <text class="lbl" x="${Math.min(Math.max(X(best), 120), 600)}" y="${Y(ys[best]) - 12}" text-anchor="middle">Pic : ${ODD.fmtNum(ys[best])}</text></svg>`;
  }
  function barChart(items, label) {
    const W = 700, rowH = 28, H = items.length * rowH + 10, x0 = 170, x1 = 640;
    const max = Math.max(...items.map((i) => i[1]), 0) || 1;
    return `<svg class="report-chart bars" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ODD.esc(label)}">${items.map(([k, v], i) => `<text x="${x0 - 10}" y="${i * rowH + 19}" text-anchor="end">${ODD.esc(String(k).slice(0, 26))}</text><rect x="${x0}" y="${i * rowH + 6}" width="${Math.max(1, ((x1 - x0) * Math.max(0, v)) / max)}" height="18" rx="3" fill="${ACCENT}" fill-opacity="${i === 0 ? 1 : 0.55}"/><text x="${x0 + ((x1 - x0) * Math.max(0, v)) / max + 6}" y="${i * rowH + 19}">${ODD.fmtNum(v)}</text>`).join('')}</svg>`;
  }

  function groupBy(rows, keyFn, valIdx, agg) {
    const m = new Map();
    rows.forEach((r) => { const k = keyFn(r); if (k == null || k === '') return; const v = valIdx < 0 ? 1 : ODD.toNum(r[valIdx]); if (!isFinite(v)) return; const e = m.get(k) || { s: 0, n: 0 }; e.s += v; e.n++; m.set(k, e); });
    return [...m.entries()].map(([k, e]) => [k, agg === 'avg' ? e.s / e.n : agg === 'count' ? e.n : e.s]);
  }

  /* ---------- rendering ---------- */
  function render(fileName, header, rows, sheetInfo) {
    header = header.map((h, i) => (h === '' || h == null) ? 'Colonne ' + (i + 1) : String(h));
    let truncated = false;
    if (rows.length > MAX_ROWS) { rows = rows.slice(0, MAX_ROWS); truncated = true; }
    const cols = profile(header, rows);
    const nums = cols.filter((c) => c.type === 'number'), dates = cols.filter((c) => c.type === 'date'), texts = cols.filter((c) => c.type === 'text');
    const cells = rows.length * header.length, emptyCells = cols.reduce((a, c) => a + c.empty, 0);
    const today = new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
    const title = fileName.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());

    // notes
    const notes = [];
    notes.push(`Le fichier compte ${rows.length.toLocaleString('fr-FR')} lignes et ${header.length} colonnes : ${nums.length} numériques, ${dates.length} de dates et ${texts.length} de texte.`);
    if (emptyCells) { const worst = [...cols].sort((a, b) => b.empty - a.empty)[0]; notes.push(`${ODD.fmtNum((emptyCells / cells) * 100, 1)}% des cellules sont vides ; « ${worst.name} » est la colonne la plus lacunaire (${worst.empty.toLocaleString('fr-FR')}).`); } else notes.push('Aucune cellule n’est vide.');
    if (nums.length) { const wide = [...nums].filter((c) => c.mean).sort((a, b) => b.sd / Math.abs(b.mean) - a.sd / Math.abs(a.mean))[0]; if (wide) notes.push(`« ${wide.name} » varie le plus par rapport à sa moyenne (écart-type ${ODD.fmtNum(wide.sd)} pour une moyenne de ${ODD.fmtNum(wide.mean)}).`); }
    const pairs = [];
    for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) { const r = corr(nums[i].series, nums[j].series); if (isFinite(r)) pairs.push([nums[i].name, nums[j].name, r]); }
    pairs.sort((a, b) => Math.abs(b[2]) - Math.abs(a[2]));
    if (pairs[0] && Math.abs(pairs[0][2]) >= 0.5) notes.push(`« ${pairs[0][0]} » et « ${pairs[0][1]} » évoluent ensemble (corrélation ${pairs[0][2].toFixed(2).replace('.', ',')}).`);
    const out1 = nums.filter((c) => c.outliers).sort((a, b) => b.outliers - a.outliers)[0];
    if (out1) notes.push(`« ${out1.name} » compte ${out1.outliers.toLocaleString('fr-FR')} valeur${out1.outliers > 1 ? 's' : ''} très éloignée${out1.outliers > 1 ? 's' : ''} de sa plage habituelle (au-delà de 1,5 × l’écart interquartile).`);
    if (dates[0] && nums[0]) {
      const d = dates[0], n = nums[0];
      const series = groupBy(rows, (r) => { const x = toDate(r[d.index]); return x ? x.toISOString().slice(0, 10) : null; }, n.index, 'sum').sort((a, b) => a[0] < b[0] ? -1 : 1);
      if (series.length > 3) { const k = Math.max(1, Math.floor(series.length / 4)); const a = series.slice(0, k).reduce((s, p) => s + p[1], 0) / k, b = series.slice(-k).reduce((s, p) => s + p[1], 0) / k; if (a) notes.push(`Entre le premier et le dernier quart de la période, la moyenne quotidienne de « ${n.name} » a ${b >= a ? 'augmenté' : 'baissé'} de ${ODD.fmtNum(Math.abs((b - a) / a) * 100, 1)} %.`); }
    }
    if (texts[0] && texts[0].top.length) notes.push(`La valeur la plus fréquente de « ${texts[0].name} » est « ${texts[0].top[0][0]} » (${texts[0].top[0][1].toLocaleString('fr-FR')} lignes).`);

    const kpiNum = nums.slice(0, 3);
    const kpis = [[`Lignes`, rows.length.toLocaleString('fr-FR'), `${header.length} colonnes`], ...kpiNum.map((c) => [`Total ${c.name}`, ODD.fmtNum(c.sum, 1), `moy. ${ODD.fmtNum(c.mean)}`])];
    while (kpis.length < 4) kpis.push([kpis.length === 1 ? 'Cellules vides' : 'Valeurs distinctes (1re col.)', kpis.length === 1 ? emptyCells.toLocaleString('fr-FR') : cols[0].distinct.toLocaleString('fr-FR'), '']);

    const colCard = (c) => {
      let dl, how;
      if (c.type === 'number') { dl = [['Somme', c.sum], ['Moyenne', c.mean], ['Médiane', c.median], ['Min', c.min], ['Max', c.max], ['Écart-type', c.sd], ['Valeurs aberrantes', c.outliers]].map(([k, v]) => `<dt>${k}</dt><dd>${ODD.fmtNum(v)}</dd>`).join(''); how = `Somme et moyenne sur les ${c.filled.toLocaleString('fr-FR')} cellules remplies ; médiane et quartiles par interpolation linéaire des valeurs triées ; écart-type d’échantillon (n − 1) ; les valeurs aberrantes sont inférieures à Q1 − 1,5·EIQ ou supérieures à Q3 + 1,5·EIQ (Q1 = ${ODD.fmtNum(c.q1)}, Q3 = ${ODD.fmtNum(c.q3)}).`; }
      else if (c.type === 'date') { dl = `<dt>Du</dt><dd>${c.min.toISOString().slice(0, 10)}</dd><dt>Au</dt><dd>${c.max.toISOString().slice(0, 10)}</dd><dt>Durée</dt><dd>${Math.round((c.max - c.min) / 864e5).toLocaleString('fr-FR')} jours</dd><dt>Distinctes</dt><dd>${c.distinct.toLocaleString('fr-FR')}</dd>`; how = 'Les valeurs ont été lues comme des dates (formats ISO, mois ou avec /) ; la durée est l’écart entre la date la plus ancienne et la plus récente.'; }
      else { dl = c.top.map(([k, v]) => `<dt>${ODD.esc(k.slice(0, 40))}</dt><dd>${v.toLocaleString('fr-FR')}</dd>`).join('') + `<dt>Distinctes</dt><dd>${c.distinct.toLocaleString('fr-FR')}</dd>`; how = `Chaque valeur a été comptée exactement ; la liste montre les valeurs les plus fréquentes. Longueur moyenne : ${ODD.fmtNum(c.avgLen, 1)} caractères.`; }
      return `<div class="ws-col"><h5>${ODD.esc(c.name)} <small>${{ number: 'nombre', date: 'date', text: 'texte' }[c.type]} · ${c.empty ? c.empty.toLocaleString('fr-FR') + ' vide(s)' : 'aucun vide'}</small></h5><dl>${dl}</dl><details><summary>Comment c’est calculé</summary><p>${how}</p></details></div>`;
    };

    const xChoices = [...dates, ...texts.filter((t) => t.distinct <= 200)];
    out.hidden = false;
    out.innerHTML = `<div class="ws-controls no-print">${sheetInfo || ''}<button class="btn-dark" data-print>Imprimer / enregistrer en PDF</button><button class="btn-line" data-csv>Télécharger le profil en CSV</button><button class="btn-line" data-new>Analyser un autre fichier</button></div>
    <article class="report" style="margin-top:18px">
      <header class="r-head" style="border-top:4px solid ${ACCENT}"><div class="r-meta"><span class="r-kind">${brand && brand.logo ? `<img class="brand-logo" src="${brand.logo}" alt="">` : ''}Rapport d’analyse</span><span>${today}</span></div>
        <h3 class="r-title">${ODD.esc(title)}</h3>
        <p class="r-for">${brand && brand.name ? `<span>Préparé pour</span> ${ODD.esc(brand.name)} <span class="gap">Source</span>` : '<span>Source</span>'} ${ODD.esc(fileName)} · ${rows.length.toLocaleString('fr-FR')} lignes${truncated ? ` (les ${MAX_ROWS.toLocaleString('fr-FR')} premières)` : ''}</p></header>
      <div class="r-body">
        <div class="kpis">${kpis.map(([l, v, d]) => `<div class="kpi"><span class="k-l">${ODD.esc(l)}</span><span class="k-v">${v}</span><span class="k-d" style="color:#6b7280">${ODD.esc(d)}</span></div>`).join('')}</div>
        <h4 class="r-h">Constats clés</h4><ul class="ws-notes">${notes.map((n) => `<li>${ODD.esc(n)}</li>`).join('')}</ul>
        ${nums.length && xChoices.length ? `<h4 class="r-h">Graphique</h4>
        <div class="ws-controls no-print"><label>Valeur <select data-y>${nums.map((c) => `<option value="${c.index}">${ODD.esc(c.name)}</option>`).join('')}<option value="-1">Nombre de lignes</option></select></label>
        <label>Par <select data-x>${xChoices.map((c) => `<option value="${c.index}">${ODD.esc(c.name)}</option>`).join('')}</select></label>
        <label>Calcul <select data-agg><option value="sum">Somme</option><option value="avg">Moyenne</option><option value="count">Nombre</option></select></label></div>
        <p class="r-sub" data-chart-sub></p><div data-chart></div>` : ''}
        ${pairs.length ? `<h4 class="r-h">Relations les plus fortes</h4><table class="r-table"><thead><tr><th>Colonne A</th><th>Colonne B</th><th>Corrélation</th></tr></thead><tbody>${pairs.slice(0, 6).map(([a, b, r]) => `<tr><td>${ODD.esc(a)}</td><td>${ODD.esc(b)}</td><td>${r.toFixed(2).replace('.', ',')}</td></tr>`).join('')}</tbody></table>` : ''}
        <h4 class="r-h">Profil des colonnes</h4><div class="ws-cols">${cols.map(colCard).join('')}</div>
      </div>
      <footer class="r-foot"><span>Tous les chiffres calculés dans votre navigateur à partir de ${ODD.esc(fileName)} · rien n’a été envoyé</span><span class="r-made">Réalisé avec OpenDataDesk</span></footer>
    </article>`;

    const drawChart = () => {
      const xs = out.querySelector('[data-x]'); if (!xs) return;
      const xi = +xs.value, yi = +out.querySelector('[data-y]').value, agg = yi < 0 ? 'count' : out.querySelector('[data-agg]').value;
      const xc = cols[xi], yName = yi < 0 ? 'Lignes' : cols[yi].name;
      let html, sub;
      if (xc.type === 'date') {
        const span = (xc.max - xc.min) / 864e5;
        const keyLen = span > 400 ? 7 : 10;
        let s = groupBy(rows, (r) => { const d = toDate(r[xi]); return d ? d.toISOString().slice(0, keyLen) : null; }, yi, agg).sort((a, b) => a[0] < b[0] ? -1 : 1);
        if (s.length > 120) { // weekly buckets
          const m = new Map(); s.forEach(([k, v]) => { const d = new Date(k + (keyLen === 7 ? '-01' : '') + 'T00:00:00Z'); const w = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5).toISOString().slice(0, 10); m.set(w, (m.get(w) || 0) + v); }); s = [...m.entries()];
        }
        html = lineChart(s.map(([k, v]) => [k.slice(keyLen === 7 ? 0 : 5), v]), `${yName} par ${xc.name}`);
        sub = `${agg === 'avg' ? 'Moyenne de' : agg === 'count' ? 'Nombre de' : 'Total de'} ${yName} par ${keyLen === 7 ? 'mois' : 'jour'} de ${xc.name}`;
      } else {
        const s = groupBy(rows, (r) => r[xi], yi, agg).sort((a, b) => b[1] - a[1]).slice(0, 12);
        html = barChart(s, `${yName} par ${xc.name}`);
        sub = `${agg === 'avg' ? 'Moyenne de' : agg === 'count' ? 'Nombre de' : 'Total de'} ${yName} pour les ${s.length} principales valeurs de ${xc.name}`;
      }
      out.querySelector('[data-chart]').innerHTML = html;
      out.querySelector('[data-chart-sub]').textContent = sub;
    };
    out.querySelectorAll('[data-x],[data-y],[data-agg]').forEach((s) => s.addEventListener('change', drawChart));
    drawChart();
    out.querySelector('[data-print]').onclick = () => window.print();
    out.querySelector('[data-new]').onclick = () => { document.querySelector('[data-drop] input').click(); };
    out.querySelector('[data-csv]').onclick = () => ODD.download(fileName.replace(/\.\w+$/, '') + '-profil.csv', ODD.toCSV([['colonne', 'type', 'remplies', 'vides', 'distinctes', 'somme', 'moyenne', 'mediane', 'min', 'max', 'ecart_type'], ...cols.map((c) => [c.name, c.type, c.filled, c.empty, c.distinct, c.sum ?? '', c.mean ?? '', c.median ?? '', c.type === 'date' ? c.min.toISOString().slice(0, 10) : c.min ?? '', c.type === 'date' ? c.max.toISOString().slice(0, 10) : c.max ?? '', c.sd ?? ''])]));
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function analyze(file) {
    out.hidden = false; out.innerHTML = '<p class="app-facts">Lecture de ' + ODD.esc(file.name) + '…</p>';
    try {
      const { sheets } = await readFile(file);
      const go = (i) => {
        const s = sheets[i];
        const picker = sheets.length > 1 ? `<label>Feuille <select data-sheet>${sheets.map((x, k) => `<option value="${k}" ${k === i ? 'selected' : ''}>${ODD.esc(x.name)}</option>`).join('')}</select></label>` : '';
        render(file.name, s.rows[0], s.rows.slice(1), picker);
        const sel = out.querySelector('[data-sheet]'); if (sel) sel.onchange = () => go(+sel.value);
      };
      go(0);
    } catch (e) { out.innerHTML = `<p class="err">Impossible de lire ${ODD.esc(file.name)} : ${ODD.esc(e.message)}</p>`; }
  }

  ODD.bindDrop(document.querySelector('[data-drop]'), analyze);

  /* ---------- load from a link (CSV/JSON/Google Sheets) ---------- */
  const urlIn = document.querySelector('[data-url]'), urlErr = document.querySelector('[data-url-err]');
  async function loadUrl() {
    let u = (urlIn.value || '').trim(); urlErr.hidden = true;
    if (!/^https?:\/\//i.test(u)) { urlErr.textContent = 'Collez un lien complet commençant par https://'; urlErr.hidden = false; return; }
    const g = u.match(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/);
    if (g && !/output=csv|format=csv/.test(u)) { const gid = (u.match(/[#&?]gid=(\d+)/) || [])[1]; u = `https://docs.google.com/spreadsheets/d/${g[1]}/export?format=csv${gid ? '&gid=' + gid : ''}`; }
    try {
      const res = await fetch(u, { credentials: 'omit' });
      if (!res.ok) throw new Error('le serveur a répondu ' + res.status);
      const blob = await res.blob();
      let name = decodeURIComponent(new URL(u).pathname.split('/').pop() || 'donnees-liees');
      if (g) name = 'feuille-google.csv'; else if (!/\.\w{2,5}$/.test(name)) name += /json/.test(blob.type) ? '.json' : '.csv';
      analyze(new File([blob], name, { type: blob.type }));
    } catch (e) {
      urlErr.textContent = `Impossible de lire ce lien (${e.message || 'bloqué par le site'}). S’il s’agit d’une feuille Google, partagez-la avec « Tous les utilisateurs disposant du lien peuvent consulter ». Sinon, téléchargez le fichier et déposez-le ci-dessus.`;
      urlErr.hidden = false;
    }
  }
  document.querySelector('[data-load-url]').addEventListener('click', loadUrl);
  urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') loadUrl(); });
  const params = new URLSearchParams(location.search);
  const sample = params.get('sample');
  if (sample && SAMPLES[sample]) {
    const rows = SAMPLES[sample]().map((r) => r.map((v) => typeof v === 'number' ? v : String(v)));
    render(SAMPLE_NAMES[sample], rows[0], rows.slice(1));
  } else if (params.get('from') === 'file') {
    ODD.takeFile().then((f) => { if (f) analyze(f); });
  }
  document.querySelectorAll('.samples a').forEach((a) => a.addEventListener('click', (e) => {
    const s = new URL(a.href).searchParams.get('sample'); if (!SAMPLES[s]) return;
    e.preventDefault(); history.replaceState(null, '', '?sample=' + s);
    const rows = SAMPLES[s]().map((r) => r.map((v) => typeof v === 'number' ? v : String(v)));
    render(SAMPLE_NAMES[s], rows[0], rows.slice(1));
  }));
})();
