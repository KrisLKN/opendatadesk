import { TOOLS, toolHref, ctaBand } from '../layout.mjs';

const plus = `<svg class="fq-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path class="v" d="M8 2v12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M2 8h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;

export function faqBlock(faqs, id = 'faq') {
  return `<section class="sec faq" id="${id}">
  <div class="faq-wrap">
    <h2>Questions fréquentes</h2>
    <div class="faq-list">
      ${faqs.map(([q, a], i) => `<div class="fq"><h3><button class="fq-btn" aria-expanded="false" aria-haspopup="true" aria-controls="${id}-a${i}" id="${id}-q${i}"><span>${q}</span>${plus}</button></h3><div class="fq-a" id="${id}-a${i}" role="region" aria-labelledby="${id}-q${i}" hidden><p>${a}</p></div></div>`).join('')}
    </div>
  </div>
</section>`;
}

export function moreTools(p, current) {
  const list = TOOLS.filter((t) => t.slug !== current).slice(0, 9);
  return `<section class="sec more-tools"><div class="mt-wrap">
  <h2>Plus d’outils gratuits</h2>
  <p>Chacun fonctionne entièrement dans votre navigateur, sans envoi de fichier ni inscription.</p>
  <div class="mt-grid">${list.map((t) => `<a class="mt-card" href="${toolHref(t, p)}"><span class="mt-t">${t.name}</span><span class="mt-d">${t.desc}</span></a>`).join('')}</div>
  <a class="mt-all" href="${p}tools/">Voir tous les outils gratuits →</a>
</div></section>`;
}

// Page outil : en-tête, zone de l'outil, étapes numérotées, exemple, article, FAQ, autres outils, appel à l'action.
export function toolPage({ slug, title, description, h1, lead, tool, steps, example, article, faqs, scripts }) {
  return {
    path: `tools/${slug}`,
    section: 'tools',
    title,
    description,
    scripts,
    body: (p) => `
<section class="th-head"><div class="th-head-in">
  <p class="eyebrow"><a href="${p}tools/">Outils gratuits</a></p>
  <h1>${h1}</h1>
  <p class="lead">${lead}</p>
</div></section>
<section class="th-tool"><div class="th-tool-in">${tool(p)}
  <p class="privacy">Fonctionne à 100 % dans votre navigateur — cette page n’envoie aucune donnée sur le réseau. Rien n’est téléversé, stocké ou partagé, et le code est public pour que chacun puisse le vérifier.</p>
</div></section>
<div class="tool-app" data-app hidden></div>
<section class="tool-steps"><ol>${steps.map((s, i) => `<li><span class="n">${i + 1}</span><p>${s}</p></li>`).join('')}</ol></section>
${example ? `<div class="sec-line"><section class="worked${example.wide ? ' wide' : ''}"><h2>${example.title}</h2>${example.figure ? `<div class="wk-grid"><div class="wk-text">${example.body}</div>${example.figure}</div>` : example.body}</section></div>` : ''}
<section class="sec sec-article"><div class="article">${article(p)}</div></section>
${faqBlock(faqs, 'faq')}
${moreTools(p, slug)}
${ctaBand(p, 'Quand un tableau ne suffit plus', 'L’espace d’analyse décrit le même fichier, le met en graphique et en fait un rapport imprimable — toujours gratuit, toujours dans votre navigateur.', 'Analyser ces données')}
`,
  };
}

export const dropzone = ({ accept, linkText = 'Cliquez pour choisir', rest = 'ou glissez-déposez', sub, max, id = 'drop' }) =>
  `<label class="dropzone" data-drop="${id}"><input type="file" accept="${accept}" hidden>
  <span class="dz-main"><span class="dz-link">${linkText}</span> ${rest}</span>
  <span class="dz-sub">${sub}</span>${max ? `<span class="dz-max">${max}</span>` : ''}</label>`;
