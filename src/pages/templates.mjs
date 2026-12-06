import { SITE } from '../layout.mjs';
import { toolPage } from './shared.mjs';

export default toolPage({
  slug: 'templates',
  title: `Modèles de tableur gratuits et formules Excel expliquées | ${SITE}`,
  description: 'Téléchargez des modèles de tableur prêts à l’emploi en Excel ou CSV, et trouvez la formule Excel, Google Sheets, SQL ou Python dont vous avez besoin, expliquée. Gratuit et open source.',
  h1: 'Modèles de tableur<br>et formules expliquées',
  lead: 'Partez d’une feuille toute prête — budget, suivi de factures, journal des ventes et plus — avec des formules qui fonctionnent, ou cherchez dans une bibliothèque d’extraits Excel, Google Sheets, SQL et Python expliqués en français.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/templates.js'],
  tool: () => `<div class="tpl-grid" data-tpls></div>
    <input type="search" class="fx-search" placeholder="Chercher une formule : « somme si », « recherche », « doublons », « mois »…" data-fx-q aria-label="Chercher une formule">
    <div data-fx></div>`,
  steps: [
    'Choisissez un modèle et téléchargez-le en .xlsx (avec formules actives) ou en CSV. Chaque modèle s’ouvre dans Excel, Google Sheets et LibreOffice.',
    'Cherchez dans la bibliothèque de formules selon ce que vous voulez faire, pas selon le nom de la fonction. Chaque fiche donne la formule Excel/Sheets, et SQL ou Python quand c’est utile.',
    'Copiez une formule en un clic et remplacez les plages d’exemple par vos propres colonnes.',
  ],
  article: () => `
<h2>Comment adapter une formule à votre feuille</h2>
<p>Chaque exemple utilise des plages simples comme A2:A100. Remplacez-les par les colonnes de votre feuille, et gardez les signes dollar ($A$2:$A$100) quand une plage doit rester fixe pendant que vous recopiez la formule vers le bas. Les formules sont écrites avec les noms anglais des fonctions et des virgules : dans un Excel en français, utilisez les noms français (SOMME.SI pour SUMIF, RECHERCHEV pour VLOOKUP…) et des points-virgules entre les arguments.</p>
<h2>Modèle ou feuille vierge ?</h2>
<p>Un modèle vous épargne la mise en place — en-têtes, formats de nombres, totaux — et montre une structure qui fonctionne déjà. Chaque modèle contient quelques lignes d’exemple pour que vous voyiez les formules calculer ; supprimez-les et ajoutez les vôtres.</p>
`,
  faqs: [
    ['Les modèles sont-ils utilisables gratuitement à des fins commerciales ?', 'Oui. Ils font partie d’un projet open source sous licence MIT.'],
    ['Les formules fonctionnent-elles dans Google Sheets ?', 'Oui. Toutes les formules Excel listées ici fonctionnent aussi dans Google Sheets, sauf mention contraire.'],
    ['Pourquoi ma formule affiche-t-elle #N/A ?', 'La valeur recherchée est introuvable. Vérifiez les espaces superflus (utilisez SUPPRESPACE/TRIM) ou un nombre enregistré comme texte.'],
    ['Puis-je proposer un modèle ou une formule ?', 'Oui — ouvrez une « issue » ou une « pull request » sur le dépôt GitHub.'],
  ],
});
