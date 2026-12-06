/* Setup flow: what you want to do, who it's for, an optional brand kit,
   and how you found us. Everything is saved in localStorage only. */
(function () {
  const host = document.querySelector('[data-onb]');
  const KEY = 'odd-profile';
  const R = ODD.root;
  const icon = (d) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const INTENTS = [
    { value: 'ask', title: 'Poser des questions sur un tableur', hint: 'Chargez un Excel ou un CSV et obtenez réponses et graphiques.', go: 'workspace/', icon: icon('<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2z"/><path d="M14 2v6h6M8 13h2M14 13h2M8 17h2M14 17h2"/>') },
    { value: 'connect', title: 'Analyser une source connectée', hint: 'Liens Google Sheets, liens CSV ou JSON, exports de base de données.', go: 'workspace/#connect', icon: icon('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>') },
    { value: 'template', title: 'Créer un tableur ou écrire des formules', hint: 'Feuilles prêtes à l’emploi, formules Excel, extraits SQL et Python.', go: 'tools/templates/', icon: icon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/>') },
    { value: 'pdf', title: 'Transformer un PDF en Excel', hint: 'Extraire les tableaux de relevés, factures et rapports.', go: 'tools/pdf-to-excel/', icon: icon('<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2z"/><path d="M14 2v6h6M10 9H8M16 13H8M16 17H8"/>') },
    { value: 'clean', title: 'Nettoyer un fichier désordonné', hint: 'Corriger formats, doublons et colonnes cassées.', go: 'tools/csv-cleaner/', icon: icon('<path d="M21 21H8a2 2 0 0 1-1.4-.6l-4-4a2 2 0 0 1 0-2.8l10-10a2 2 0 0 1 2.8 0l6 6a2 2 0 0 1 0 2.8L12.8 21"/><path d="m5.1 11.1 8.8 8.8"/>') },
    { value: 'dashboard', title: 'Créer un tableau de bord ou un rapport', hint: 'Graphiques et rapports à imprimer et à retrouver.', go: 'workspace/', icon: icon('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>') },
    { value: 'else', title: 'Autre chose', hint: 'Commencer avec un espace vide et explorer.', go: 'workspace/', icon: icon('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>') },
  ];
  const WORK_FOR = [
    { value: 'employer', label: 'L’entreprise où je travaille', hint: 'Rapports pour mon équipe ou mon entreprise' },
    { value: 'own_business', label: 'Ma propre entreprise', hint: 'Une activité que je dirige ou possède' },
    { value: 'clients', label: 'Mes clients', hint: 'Agence, consultant ou indépendant : rapports pour des clients' },
    { value: 'school', label: 'Études ou cours', hint: 'Cours, devoirs, recherche' },
    { value: 'personal', label: 'Projets personnels', hint: 'Budgets, projets perso, apprentissage' },
  ];
  const BRAND = {
    employer: { title: 'Pour quelle entreprise travaillez-vous ?', lede: 'Créez un kit de marque avec son nom, son logo et sa couleur pour que vos graphiques et rapports soient assortis.', use: 'Utiliser cette entreprise' },
    own_business: { title: 'Comment s’appelle votre entreprise ?', lede: 'Créez un kit de marque avec son nom, son logo et sa couleur pour que vos graphiques et rapports soient assortis.', use: 'Utiliser cette entreprise' },
    clients: { title: 'Ajoutez votre premier client', lede: 'Créez un kit de marque avec son nom, son logo et sa couleur pour que ses rapports lui ressemblent.', use: 'Ajouter ce client' },
  };
  const SOURCES = [
    ['search', 'Google ou un autre moteur de recherche'], ['ai_assistant', 'ChatGPT, Claude ou une autre IA'], ['youtube', 'YouTube'], ['tiktok_instagram', 'TikTok ou Instagram'], ['linkedin', 'LinkedIn'],
    ['reddit', 'Reddit'], ['friend_colleague', 'Un ami ou un collègue'], ['github', 'GitHub'], ['ad', 'Une publicité'], ['other', 'Autre chose'],
  ];

  let prof = {};
  try { prof = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { prof = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prof)); } catch { /* storage full or blocked */ } };
  const next = new URLSearchParams(location.search).get('next');
  const hasBrand = () => !!BRAND[prof.workFor];
  const total = () => hasBrand() ? 4 : 3;
  let step = 1;

  function progress(n) {
    const t = total(), shown = n === 4 ? t : n;
    document.querySelector('[data-step-label]').textContent = `Étape ${shown} sur ${t}`;
    document.querySelector('[data-track]').innerHTML = Array.from({ length: t }, (_, i) => `<i class="${i < shown ? 'on' : ''}"></i>`).join('');
  }
  const back = (to) => `<button type="button" class="onb-back" data-back="${to}">← Retour</button>`;

  function render() {
    progress(step);
    if (step === 1) {
      host.innerHTML = `<h1 class="onb-title" tabindex="-1">Que voulez-vous faire en premier ?</h1><p class="onb-lede">Choisissez et nous ouvrirons le bon outil. Tout le reste reste disponible.</p>
      <div class="onb-grid" role="radiogroup" aria-label="Que voulez-vous faire en premier ?">${INTENTS.map((o) => `<label class="onb-tile" data-selected="${prof.intent === o.value}"><input type="radio" name="intent" value="${o.value}" ${prof.intent === o.value ? 'checked' : ''}><span class="onb-ic">${o.icon}</span><span><span class="onb-tt">${o.title}</span><span class="onb-th">${o.hint}</span></span></label>`).join('')}</div>
      <input class="onb-input" data-detail maxlength="300" placeholder="Autre chose ? Dites-nous ce dont vous avez besoin (facultatif)" value="${ODD.esc(prof.intentDetail || '')}" ${prof.intent === 'else' ? '' : 'hidden'}>
      <div class="onb-actions"><a class="onb-back" href="${R}workspace/?skip=1">Passer la configuration</a><button class="btn-dark" data-next ${prof.intent ? '' : 'disabled'}>Suivant</button></div>`;
      host.querySelectorAll('input[name=intent]').forEach((r) => r.addEventListener('change', () => {
        prof.intent = r.value; save();
        host.querySelectorAll('.onb-tile').forEach((t) => t.dataset.selected = String(t.querySelector('input').checked));
        host.querySelector('[data-detail]').hidden = r.value !== 'else';
        host.querySelector('[data-next]').disabled = false;
      }));
      host.querySelector('[data-detail]').addEventListener('input', (e) => { prof.intentDetail = e.target.value; save(); });
      host.querySelector('[data-next]').onclick = () => { step = 2; render(); };
    } else if (step === 2) {
      host.innerHTML = `${back(1)}<h1 class="onb-title" tabindex="-1">Pour qui est ce travail ?</h1><p class="onb-lede">Choisissez ce qui correspond le mieux.</p>
      <div class="onb-chips" role="radiogroup" aria-label="Pour qui est ce travail ?">${WORK_FOR.map((o) => `<label class="onb-chip" data-selected="${prof.workFor === o.value}"><input type="radio" name="workfor" value="${o.value}" ${prof.workFor === o.value ? 'checked' : ''}><span class="onb-radio"></span><span><span class="onb-tt">${o.label}</span><span class="onb-th">${o.hint}</span></span></label>`).join('')}</div>
      <div class="onb-actions"><span></span><button class="btn-dark" data-next ${prof.workFor ? '' : 'disabled'}>Continuer</button></div>`;
      host.querySelectorAll('input[name=workfor]').forEach((r) => r.addEventListener('change', () => {
        prof.workFor = r.value; save();
        host.querySelectorAll('.onb-chip').forEach((t) => t.dataset.selected = String(t.querySelector('input').checked));
        host.querySelector('[data-next]').disabled = false; progress(2);
      }));
      host.querySelector('[data-next]').onclick = () => { step = hasBrand() ? 3 : 4; render(); };
    } else if (step === 3) {
      const b = BRAND[prof.workFor], kit = prof.brand || {};
      host.innerHTML = `${back(2)}<p class="onb-eyebrow">Facultatif</p><h1 class="onb-title" tabindex="-1">${b.title}</h1><p class="onb-lede">${b.lede}</p>
      <div class="onb-brand">
        <label class="onb-field">Nom<input class="onb-input" data-bname maxlength="80" placeholder="${prof.workFor === 'clients' ? 'Nom du client' : 'Nom de l’entreprise'}" value="${ODD.esc(kit.name || '')}"></label>
        <label class="onb-field">Couleur de marque<span class="onb-color"><input type="color" data-bcolor value="${kit.color || '#2563eb'}"><span data-bhex>${kit.color || '#2563eb'}</span></span></label>
        <label class="onb-field">Logo (facultatif, PNG/JPG/SVG de moins de 200 Ko)<input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" data-blogo></label>
        <div class="onb-preview" data-bprev></div>
      </div>
      <div class="onb-actions"><button type="button" class="onb-back" data-skip>Passer</button><button class="btn-dark" data-use>${b.use}</button></div>`;
      const nm = host.querySelector('[data-bname]'), col = host.querySelector('[data-bcolor]');
      const draft = { name: kit.name || '', color: kit.color || '#2563eb', logo: kit.logo || '' };
      const prev = () => { host.querySelector('[data-bprev]').innerHTML = `<span class="onb-swatch" style="background:${draft.color}"></span>${draft.logo ? `<img src="${draft.logo}" alt="" height="28">` : ''}<strong>${ODD.esc(draft.name || 'Votre marque')}</strong>`; host.querySelector('[data-bhex]').textContent = draft.color; };
      nm.oninput = () => { draft.name = nm.value; prev(); };
      col.oninput = () => { draft.color = col.value; prev(); };
      host.querySelector('[data-blogo]').onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        if (f.size > 200 * 1024) { alert('Choisissez un logo de moins de 200 Ko.'); return; }
        const rd = new FileReader(); rd.onload = () => { draft.logo = rd.result; prev(); }; rd.readAsDataURL(f);
      };
      prev();
      host.querySelector('[data-skip]').onclick = () => { step = 4; render(); };
      host.querySelector('[data-use]').onclick = () => { prof.brand = draft; save(); step = 4; render(); };
    } else {
      host.innerHTML = `${back(hasBrand() ? 3 : 2)}<p class="onb-eyebrow">Dernière question, facultative</p><h1 class="onb-title" tabindex="-1">Comment nous avez-vous connus ?</h1><p class="onb-lede">Un clic et c’est parti. (Cela reste sur votre appareil — c’est juste un pense-bête.)</p>
      <div class="onb-grid onb-grid-s" role="radiogroup" aria-label="Comment nous avez-vous connus ?">${SOURCES.map(([v, l]) => `<label class="onb-tile small" data-selected="${prof.source === v}"><input type="radio" name="src" value="${v}" ${prof.source === v ? 'checked' : ''}><span class="onb-tt">${l}</span></label>`).join('')}</div>
      <input class="onb-input" data-other maxlength="200" placeholder="Où était-ce ? (facultatif)" value="${ODD.esc(prof.sourceOther || '')}" ${prof.source === 'other' ? '' : 'hidden'}>
      <div class="onb-actions"><button type="button" class="onb-back" data-finish>Passer</button><button class="btn-dark" data-finish>Continuer</button></div>`;
      host.querySelectorAll('input[name=src]').forEach((r) => r.addEventListener('change', () => {
        prof.source = r.value; save();
        host.querySelectorAll('.onb-tile').forEach((t) => t.dataset.selected = String(t.querySelector('input').checked));
        const o = host.querySelector('[data-other]'); o.hidden = r.value !== 'other';
        if (r.value !== 'other') finish(); else o.focus();
      }));
      host.querySelector('[data-other]').addEventListener('input', (e) => { prof.sourceOther = e.target.value; save(); });
      host.querySelector('[data-other]').addEventListener('keydown', (e) => { if (e.key === 'Enter') finish(); });
      host.querySelectorAll('[data-finish]').forEach((b) => b.onclick = finish);
    }
    host.querySelectorAll('[data-back]').forEach((b) => b.onclick = () => { step = +b.dataset.back; render(); });
    const h = host.querySelector('.onb-title'); if (h && step > 1) h.focus();
  }

  function finish() {
    prof.done = true; prof.at = new Date().toISOString(); save();
    const it = INTENTS.find((i) => i.value === prof.intent);
    location.href = R + (next && /^[\w\-/#?=.]+$/.test(next) ? next.replace(/^\//, '') : it ? it.go : 'workspace/');
  }
  render();
})();
