import { SITE, TOOLS, toolHref, ctaBand } from '../layout.mjs';

export default {
  path: 'tools',
  section: 'tools',
  title: `Outils de données gratuits — sans envoi, sans inscription | ${SITE}`,
  description: 'Des outils de données gratuits et open source qui fonctionnent dans votre navigateur.',
  body: (p) => `
<section class="tool-hero"><div class="th-head">
  <p class="eyebrow">Open source</p>
  <h1>Outils de données gratuits</h1>
  <p class="lead">Chaque outil fonctionne entièrement dans votre navigateur : votre fichier ne quitte jamais votre appareil. Sans envoi, sans inscription, sans limite.</p>
</div></section>
<section class="sec more-tools" style="border-top:0;padding-top:0"><div class="mt-wrap">
  <div class="mt-grid">${TOOLS.map((t) => `<a class="mt-card" href="${toolHref(t, p)}"><span class="mt-t">${t.name}${t.built ? '' : ' <em class="soon">dans un autre outil</em>'}</span><span class="mt-d">${t.desc}</span></a>`).join('')}</div>
</div></section>
${ctaBand(p, 'Besoin d’un résumé plutôt que d’un tableau ?', 'L’espace de travail profile n’importe quel fichier CSV ou Excel et le transforme en rapport imprimable — gratuit et privé.', 'Ouvrir l’espace de travail')}
`,
};
