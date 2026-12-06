// Gabarit commun : <head>, en-tête avec menus, menu mobile, pied de page.
export const SITE = 'OpenDataDesk';
export const REPO = 'https://github.com/KrisLKN/opendatadesk';

export const TOOLS = [
  { slug: 'csv-viewer', name: 'Lecteur CSV', short: 'Lecteur CSV', desc: 'Ouvrir un CSV en tableau triable', list: 'Lire un CSV en tableau triable et filtrable', built: true },
  { slug: 'excel-viewer', name: 'Lecteur Excel', short: 'Lecteur Excel', desc: 'Lire des .xlsx et .xls sans Office', list: 'Lire des classeurs .xlsx sans Office', built: true },
  { slug: 'large-csv-viewer', name: 'Lecteur de gros CSV', short: 'Gros fichiers CSV', desc: 'Parcourir des CSV trop lourds pour Excel', list: 'Parcourir des CSV trop lourds pour Excel', built: true },
  { slug: 'excel-to-csv', name: 'Convertisseur Excel → CSV', short: 'Excel vers CSV', desc: 'Feuilles .xlsx en CSV, et inversement', list: 'Feuilles Excel en CSV, et l’inverse', built: true },
  { slug: 'csv-to-chart', name: 'CSV en graphique', short: 'CSV en graphique', desc: 'Barres, courbes ou camembert depuis un CSV', list: 'Barres ou courbes directement depuis un fichier', anchor: 'workspace/' },
  { slug: 'csv-splitter', name: 'Découpeur de CSV', short: 'Découper un CSV', desc: 'Couper un gros CSV en petits fichiers', list: 'Couper par nombre de lignes, en-tête conservé', anchor: 'tools/csv-cleaner/#split' },
  { slug: 'merge-csv', name: 'Fusionner des CSV', short: 'Fusionner des CSV', desc: 'Réunir plusieurs CSV en un seul', list: 'Réunir des CSV aux colonnes différentes', anchor: 'tools/csv-cleaner/#merge' },
  { slug: 'templates', name: 'Modèles et formules', short: 'Modèles et formules', desc: 'Tableaux prêts à l’emploi et formules Excel', list: 'Tableaux prêts à l’emploi, formules expliquées', built: true },
  { slug: 'pdf-to-excel', name: 'PDF vers Excel', short: 'PDF vers Excel', desc: 'Extraire les tableaux d’un relevé PDF', list: 'Extraire les tableaux de relevés et rapports', built: true },
  { slug: 'csv-cleaner', name: 'Nettoyeur de CSV', short: 'Nettoyer un CSV', desc: 'Corriger formats, doublons et trous', list: 'Corriger doublons, espaces et dates cassées', built: true },
];

export const toolHref = (t, p) => p + (t.built ? `tools/${t.slug}/` : t.anchor);

const SOLUTIONS = [
  { name: 'Rapports SEO', desc: 'Exports de trafic de recherche, résumés' },
  { name: 'Rapports clients', desc: 'Des chiffres mensuels lisibles' },
  { name: 'Analyse d’enquêtes', desc: 'Des réponses brutes à une synthèse' },
  { name: 'Générateur de rapports', desc: 'N’importe quel tableau → un rapport' },
  { name: 'Visualisation de données', desc: 'Des graphiques nets, dans le navigateur' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export { esc };

const logo = (p) => `<a class="logo" href="${p}" aria-label="Accueil ${SITE}">
  <svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="9" width="3.2" height="6" rx="0.8" fill="#2563eb"/><rect x="7.4" y="5" width="3.2" height="10" rx="0.8" fill="#2563eb"/><rect x="13.8" y="1" width="3.2" height="14" rx="0.8" fill="#2563eb"/></svg>
  <span>${SITE}</span></a>`;
export { logo };

const chevron = `<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function header(page, p) {
  const toolsActive = page.section === 'tools' ? ' active' : '';
  const toolItems = TOOLS.map((t) => `<a class="menu-item" href="${toolHref(t, p)}"><span class="mi-title">${t.name}</span><span class="mi-desc">${t.desc}</span></a>`).join('');
  const solItems = SOLUTIONS.map((s) => `<a class="menu-item" href="${p}workspace/"><span class="mi-title">${s.name}</span><span class="mi-desc">${s.desc}</span></a>`).join('');
  const mTools = TOOLS.map((t) => `<a href="${toolHref(t, p)}">${t.name}</a>`).join('');
  const mSol = SOLUTIONS.map((s) => `<a href="${p}workspace/">${s.name}</a>`).join('');
  return `<header class="site-header"><nav class="nav container" aria-label="Navigation principale">
  ${logo(p)}
  <div class="nav-links">
    <div class="dd" data-dd>
      <button class="nav-link dd-btn${toolsActive}" aria-expanded="false" aria-haspopup="true">Outils gratuits ${chevron}</button>
      <div class="dd-panel dd-tools" role="menu"><div class="menu-grid">${toolItems}</div><div class="menu-foot"><a href="${p}tools/">Tous les outils gratuits →</a></div></div>
    </div>
    <div class="dd" data-dd>
      <button class="nav-link dd-btn" aria-expanded="false" aria-haspopup="true">Solutions ${chevron}</button>
      <div class="dd-panel dd-sol" role="menu"><div class="menu-grid">${solItems}</div></div>
    </div>
    <a class="nav-link" href="${p}tools/templates/">Modèles</a>
    <a class="nav-link" href="${REPO}">GitHub</a>
    <a class="nav-link" href="${p}#how">Guide</a>
    <a class="btn-dark" href="${p}workspace/">Ouvrir l’espace</a>
  </div>
  <button class="burger" aria-label="Ouvrir le menu de navigation" aria-expanded="false" data-burger>
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
  </button>
</nav>
<div class="mobile-menu" data-mobile hidden>
  <div class="mm-top container">${logo(p)}<button class="mm-close" aria-label="Fermer le menu de navigation" data-close>
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 5l12 12M17 5 5 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
  <div class="mm-body">
    <div class="mm-label">Outils gratuits</div>${mTools}<a class="mm-all" href="${p}tools/">Tous les outils gratuits →</a>
    <div class="mm-label">Solutions</div>${mSol}
    <div class="mm-label">Plus</div><a href="${p}tools/templates/">Modèles</a><a href="${REPO}">GitHub</a><a href="${p}#how">Guide</a>
    <a class="btn-dark mm-cta" href="${p}workspace/">Ouvrir l’espace</a>
  </div>
</div></header>`;
}

export function ctaBand(p, title, text, label, href = 'workspace/') {
  return `<section class="cta-wrap"><div class="container"><div class="cta-band">
  <h2>${title}</h2><p>${text}</p>
  <a class="btn-white" href="${p}${href}">${label} <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
</div></div></section>`;
}

function footer(p) {
  const col = (title, links) => `<div class="f-col"><h3>${title}</h3><ul>${links.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer"><div class="container f-inner">
  <div class="f-grid">
    <div class="f-brand">${logo(p)}<p>L’atelier de données libre et gratuit qui transforme vos tableaux en rapports à partager.</p></div>
    ${col('Produit', [['Espace d’analyse', p + 'workspace/'], ['Exemple de rapport', p + '#report'], ['Générateur de rapports', p + 'workspace/'], ['Visualisation', p + 'workspace/'], ['Code source', REPO], ['Tous les outils', p + 'tools/']])}
    ${col('Outils gratuits', TOOLS.map((t) => [t.name, toolHref(t, p)]))}
    ${col('Solutions', [['Rapports SEO', p + 'workspace/'], ['Rapports clients', p + 'workspace/'], ['Analyse d’enquêtes', p + 'workspace/'], ['Analyse de texte libre', p + 'workspace/'], ['Tableaux de bord', p + 'workspace/']])}
    ${col('Open source', [['Dépôt GitHub', REPO], ['Signaler un bug', REPO + '/issues'], ['Contribuer', REPO + '/pulls'], ['Licence MIT', REPO + '/blob/main/LICENSE'], ['Versions', REPO + '/releases'], ['Discussions', REPO + '/discussions']])}
    ${col('À propos', [['Fonctionnement', p + '#how'], ['Questions', p + '#faq'], ['Confidentialité', p + '#faq'], ['Auto-hébergement', REPO + '#readme'], ['Historique', REPO + '/commits/main'], ['Conditions', REPO + '/blob/main/LICENSE']])}
  </div>
  <nav class="f-guides" aria-label="Guides"><h3>Guides</h3><div>
    <a href="${p}#how">Analyser un tableau</a><a href="${p}tools/csv-viewer/">Ouvrir un CSV sans risque</a><a href="${p}tools/excel-viewer/">Lire Excel sans Office</a>
    <a href="${p}tools/large-csv-viewer/">Parcourir un énorme CSV</a><a href="${p}tools/excel-to-csv/">Convertir Excel en CSV</a><a href="${p}workspace/">Résumer une enquête</a>
    <a href="${p}#report">Exemple de rapport</a><a href="${p}#faq">Questions fréquentes</a><a href="${REPO}">L’installer chez soi</a>
  </div></nav>
  <div class="f-bottom"><p>© 2026 ${SITE}. Libre et gratuit sous licence MIT. Vos fichiers sont lus dans votre navigateur et ne sont jamais envoyés.</p><p>Code source sur <a href="${REPO}">GitHub</a></p></div>
</div></footer>`;
}

export function renderPage(page, p) {
  const scripts = (page.scripts || []).map((s) => s.endsWith('.mjs') ? `<script type="module" src="${p + s}"></script>` : `<script src="${p + s}" defer></script>`).join('\n');
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 16'%3E%3Crect x='1' y='9' width='3.2' height='6' fill='%232563eb'/%3E%3Crect x='7.4' y='5' width='3.2' height='10' fill='%232563eb'/%3E%3Crect x='13.8' y='1' width='3.2' height='14' fill='%232563eb'/%3E%3C/svg%3E">
<link rel="stylesheet" href="${p}assets/fonts/inter/font.css">
<link rel="stylesheet" href="${p}assets/fonts/inter-tight/font.css">
<link rel="stylesheet" href="${p}assets/style.css">
<script src="${p}assets/js/common.js" defer></script>
${scripts}
</head>
<body data-root="${p}">
${header(page, p)}
<main>
${page.body(p)}
</main>
${footer(p)}
</body>
</html>`;
}
