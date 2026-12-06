/* Shared behaviour for every page: menus, FAQ accordion, drop zones,
   CSV parsing, a sortable/searchable data grid and small helpers. */
(function () {
  'use strict';
  const ODD = (window.ODD = {});

  /* ---------- header dropdowns ---------- */
  const dds = Array.from(document.querySelectorAll('[data-dd]'));
  const closeAll = (except) => dds.forEach((d) => { if (d !== except) { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); } });
  dds.forEach((dd) => {
    const btn = dd.querySelector('.dd-btn');
    let timer;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !dd.classList.contains('open');
      closeAll(dd);
      dd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    dd.addEventListener('mouseenter', () => { if (!matchMedia('(hover: hover)').matches) return; clearTimeout(timer); closeAll(dd); dd.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('mouseleave', () => { if (!matchMedia('(hover: hover)').matches) return; timer = setTimeout(() => { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 150); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-dd]')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeMobile(); } });

  /* ---------- mobile menu ---------- */
  const burger = document.querySelector('[data-burger]');
  const mobile = document.querySelector('[data-mobile]');
  function closeMobile() { if (!mobile || mobile.hidden) return; mobile.hidden = true; document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  if (burger && mobile) {
    burger.addEventListener('click', () => { mobile.hidden = false; document.body.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); });
    mobile.querySelector('[data-close]').addEventListener('click', closeMobile);
    mobile.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobile));
  }

  /* ---------- FAQ accordion (one open at a time) ---------- */
  const fqBtns = Array.from(document.querySelectorAll('.fq-btn'));
  fqBtns.forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    fqBtns.forEach((b) => { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; });
    btn.setAttribute('aria-expanded', String(open));
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
  }));

  /* ---------- helpers ---------- */
  ODD.root = document.body.dataset.root || './';
  ODD.esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  ODD.fmtBytes = (n) => n < 1024 ? n + ' o' : n < 1048576 ? (n / 1024).toFixed(1).replace('.', ',') + ' Ko' : n < 1073741824 ? (n / 1048576).toFixed(1).replace('.', ',') + ' Mo' : (n / 1073741824).toFixed(2).replace('.', ',') + ' Go';
  ODD.fmtNum = (n, d = 2) => (n == null || !isFinite(n)) ? '—' : Math.abs(n) >= 1e15 ? n.toExponential(3) : n.toLocaleString('fr-FR', { maximumFractionDigits: d });
  ODD.download = (name, data, type = 'text/csv;charset=utf-8') => {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  /* ---------- drop zones ---------- */
  ODD.bindDrop = (zone, onFile) => {
    if (!zone) return;
    const input = zone.querySelector('input[type=file]');
    input.addEventListener('change', () => { if (input.files[0]) onFile(input.files[0]); input.value = ''; });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('over'));
    zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) onFile(f); });
  };

  /* ---------- CSV ---------- */
  ODD.detectDelimiter = (text) => {
    const sample = text.slice(0, 20000).split(/\r?\n/).slice(0, 20).filter(Boolean);
    let best = ',', bestScore = -1;
    for (const d of [',', ';', '\t', '|']) {
      const counts = sample.map((l) => countOutsideQuotes(l, d));
      const min = Math.min(...counts), avg = counts.reduce((a, b) => a + b, 0) / (counts.length || 1);
      const score = min > 0 ? avg + (counts.every((c) => c === counts[0]) ? 100 : 0) : 0;
      if (score > bestScore) { bestScore = score; best = d; }
    }
    return best;
  };
  function countOutsideQuotes(line, d) { let n = 0, q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === d && !q) n++; } return n; }

  ODD.parseCSV = (text, delim) => {
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    if (/^sep=.\r?\n/.test(text)) { delim = delim || text[4]; text = text.replace(/^sep=.\r?\n/, ''); }
    delim = delim || ODD.detectDelimiter(text);
    const rows = []; let row = [], field = '', i = 0, q = false; const n = text.length;
    while (i < n) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } q = false; i++; continue; }
        field += c; i++; continue;
      }
      if (c === '"' && field === '') { q = true; i++; continue; }
      if (c === delim) { row.push(field); field = ''; i++; continue; }
      if (c === '\r') { i++; continue; }
      if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
      field += c; i++;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    while (rows.length && rows[rows.length - 1].every((v) => v === '')) rows.pop();
    return { rows, delimiter: delim };
  };
  ODD.delimName = (d) => ({ ',': 'virgule', ';': 'point-virgule', '\t': 'tabulation', '|': 'barre verticale' }[d] || JSON.stringify(d));
  ODD.toCSV = (rows, delim = ',') => rows.map((r) => r.map((v) => {
    v = v == null ? '' : String(v);
    return /[",\r\n]/.test(v) || v.includes(delim) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }).join(delim)).join('\r\n');

  ODD.isNum = (v) => v !== '' && v != null && /^\s*[-+]?(\d{1,3}(,\d{3})+|\d+)?(\.\d+)?([eE][-+]?\d+)?\s*%?\s*$/.test(String(v)) && /\d/.test(String(v));
  ODD.toNum = (v) => { if (typeof v === 'number') return v; const s = String(v).replace(/[,\s%]/g, ''); return s === '' ? NaN : Number(s); };

  /* ---------- data grid: sort, search, paging ---------- */
  ODD.grid = (host, header, rows, opts = {}) => {
    const pageSize = opts.pageSize || 100;
    let view = rows.map((r, i) => ({ r, i }));
    let sortCol = -1, sortDir = 1, page = 0, query = '';
    const numCols = header.map((_, c) => { let num = 0, tot = 0; for (let i = 0; i < Math.min(rows.length, 200); i++) { const v = rows[i][c]; if (v !== '' && v != null) { tot++; if (ODD.isNum(v)) num++; } } return tot > 0 && num / tot > 0.8; });
    host.innerHTML = `<div class="app-bar"><input type="search" placeholder="Chercher dans toutes les lignes…" aria-label="Chercher dans les lignes"><span class="match" style="font-size:13px;color:#6b7280"></span></div>
      <div class="grid-wrap"><table class="dgrid"><thead></thead><tbody></tbody></table></div>
      <div class="app-foot"><span class="range"></span><div class="pager"><button data-p="first" aria-label="Première page">«</button><button data-p="prev">Préc.</button><span class="pg"></span><button data-p="next">Suiv.</button><button data-p="last" aria-label="Dernière page">»</button></div></div>`;
    const thead = host.querySelector('thead'), tbody = host.querySelector('tbody');
    const search = host.querySelector('input[type=search]');
    function apply() {
      const q = query.toLowerCase();
      view = rows.map((r, i) => ({ r, i }));
      if (q) view = view.filter(({ r }) => r.some((v) => String(v ?? '').toLowerCase().includes(q)));
      if (sortCol >= 0) {
        const num = numCols[sortCol];
        view.sort((a, b) => {
          let x = a.r[sortCol] ?? '', y = b.r[sortCol] ?? '';
          if (x === '' && y !== '') return 1; if (y === '' && x !== '') return -1;
          if (num) { x = ODD.toNum(x); y = ODD.toNum(y); return (x - y) * sortDir; }
          return String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: 'base' }) * sortDir;
        });
      }
      page = 0; draw();
    }
    function draw() {
      thead.innerHTML = '<tr><th class="rn">#</th>' + header.map((h, c) => `<th data-c="${c}">${ODD.esc(h || 'Colonne ' + (c + 1))}<span class="sort">${c === sortCol ? (sortDir > 0 ? '▲' : '▼') : '↕'}</span></th>`).join('') + '</tr>';
      const pages = Math.max(1, Math.ceil(view.length / pageSize));
      page = Math.min(page, pages - 1);
      const slice = view.slice(page * pageSize, page * pageSize + pageSize);
      tbody.innerHTML = slice.map(({ r, i }) => '<tr><td class="rn">' + (i + 1) + '</td>' + header.map((_, c) => `<td class="${numCols[c] ? 'num' : ''}" title="${ODD.esc(r[c])}">${ODD.esc(r[c])}</td>`).join('') + '</tr>').join('');
      host.querySelector('.range').textContent = view.length ? `Lignes ${(page * pageSize + 1).toLocaleString('fr-FR')}–${Math.min(view.length, (page + 1) * pageSize).toLocaleString('fr-FR')} sur ${view.length.toLocaleString('fr-FR')}` : 'Aucune ligne correspondante';
      host.querySelector('.pg').textContent = `Page ${page + 1} sur ${pages}`;
      host.querySelector('.match').textContent = query ? `${view.length.toLocaleString('fr-FR')} résultat${view.length === 1 ? '' : 's'}` : '';
      host.querySelector('[data-p=first]').disabled = host.querySelector('[data-p=prev]').disabled = page === 0;
      host.querySelector('[data-p=next]').disabled = host.querySelector('[data-p=last]').disabled = page >= pages - 1;
    }
    thead.addEventListener('click', (e) => { const th = e.target.closest('th[data-c]'); if (!th) return; const c = +th.dataset.c; if (sortCol === c) sortDir = -sortDir; else { sortCol = c; sortDir = 1; } apply(); });
    let t; search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { query = search.value.trim(); apply(); }, 150); });
    host.querySelector('.pager').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const pages = Math.ceil(view.length / pageSize);
      page = { first: 0, prev: page - 1, next: page + 1, last: pages - 1 }[b.dataset.p]; draw();
      host.querySelector('.grid-wrap').scrollTop = 0;
    });
    draw();
    return { getView: () => view.map((v) => v.r) };
  };

  /* ---------- hand a file to the workspace via IndexedDB ---------- */
  function db() { return new Promise((res, rej) => { const r = indexedDB.open('odd', 1); r.onupgradeneeded = () => r.result.createObjectStore('pending'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
  ODD.stashFile = async (file) => { const d = await db(); await new Promise((res, rej) => { const tx = d.transaction('pending', 'readwrite'); tx.objectStore('pending').put(file, 'file'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); };
  ODD.takeFile = async () => { try { const d = await db(); return await new Promise((res) => { const tx = d.transaction('pending', 'readwrite'); const st = tx.objectStore('pending'); const g = st.get('file'); g.onsuccess = () => { st.delete('file'); res(g.result || null); }; g.onerror = () => res(null); }); } catch { return null; } };
  ODD.openInWorkspace = async (file) => { try { await ODD.stashFile(file); } catch (e) { /* ignore */ } location.href = ODD.root + 'workspace/?from=file'; };

  /* ---------- sample data (made up, generated in the browser) ---------- */
  ODD.rand = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  ODD.sampleOrders = () => {
    const r = ODD.rand(7), cities = ['Lisbonne', 'Porto', 'Madrid', 'Lyon', 'Berlin', 'Dublin', 'Oslo', 'Milan'], cats = ['Tentes', 'Sacs à dos', 'Chaussures', 'Vestes', 'Cuisine', 'Éclairage'];
    const rows = [['id_commande', 'date', 'client', 'ville', 'categorie', 'quantite', 'prix_unitaire', 'total', 'code_postal']];
    for (let i = 0; i < 260; i++) {
      const d = new Date(Date.UTC(2026, 0, 1) + Math.floor(r() * 180) * 864e5).toISOString().slice(0, 10);
      const q = 1 + Math.floor(r() * 5), p = +(9 + r() * 240).toFixed(2);
      rows.push(['A' + String(10400 + i), d, 'Client ' + (100 + Math.floor(r() * 900)), cities[Math.floor(r() * cities.length)], cats[Math.floor(r() * cats.length)], String(q), p.toFixed(2), (q * p).toFixed(2), String(Math.floor(r() * 99999)).padStart(5, '0')]);
    }
    return rows;
  };
})();
