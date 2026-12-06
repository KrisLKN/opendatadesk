import { SITE } from '../layout.mjs';
import { toolPage, dropzone } from './shared.mjs';

export default toolPage({
  slug: 'csv-cleaner',
  title: `Nettoyeur CSV — réparer gratuitement un fichier CSV ou Excel désordonné | ${SITE}`,
  description: 'Supprimez les doublons, les espaces superflus et les lignes vides, corrigez dates et nombres, découpez ou fusionnez des CSV. Gratuit, open source, dans votre navigateur.',
  h1: 'Nettoyeur CSV — réparez un<br>fichier désordonné en secondes',
  lead: 'Supprimez les lignes en double, les espaces parasites et les colonnes vides, corrigez les dates et les nombres, puis téléchargez un fichier propre. Vous pouvez aussi découper un gros CSV ou en fusionner plusieurs. Rien ne quitte votre navigateur.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/csv-cleaner.js'],
  tool: () => `${dropzone({ accept: '.csv,.tsv,.txt,.xlsx,.xls,.ods', sub: 'Déposez un fichier .csv, .tsv ou Excel à nettoyer', max: '50 Mo max.' })}
    <div class="alt-row"><span>Pas de fichier sous la main ?</span><button class="btn-line" data-sample>Essayer un exemple désordonné</button></div>
    <div class="subtool" id="split"><h2>Découper un CSV en fichiers plus petits</h2><p>Coupez un fichier en parties d’un nombre fixe de lignes. Chaque partie garde la ligne d’en-tête.</p>
      <div class="row"><label>Lignes par fichier <input type="number" min="1" value="10000" data-split-n></label><label class="btn-line" style="cursor:pointer">Choisir le CSV à découper<input type="file" accept=".csv,.tsv,.txt" hidden data-split-file></label><span data-split-msg></span></div></div>
    <div class="subtool" id="merge"><h2>Fusionner plusieurs fichiers CSV en un seul</h2><p>Les colonnes sont associées par nom d’en-tête : des fichiers aux colonnes différentes ou dans un autre ordre s’alignent quand même. Les valeurs manquantes restent vides.</p>
      <div class="row"><label class="btn-line" style="cursor:pointer">Choisir les CSV à fusionner<input type="file" accept=".csv,.tsv,.txt" multiple hidden data-merge-files></label><label><input type="checkbox" data-merge-src checked> Ajouter une colonne « fichier_source »</label><span data-merge-msg></span></div></div>`,
  steps: [
    'Déposez un fichier .csv, .tsv ou Excel désordonné (jusqu’à 50 Mo), ou essayez l’exemple pour voir ce qui est corrigé.',
    'Cochez les corrections voulues : supprimer les espaces, les doublons, les lignes ou colonnes vides, uniformiser les dates, nettoyer les nombres, corriger la casse. Chaque correction indique combien de cellules elle a modifiées.',
    'Vérifiez le tableau nettoyé, puis téléchargez-le en CSV ou en .xlsx. Besoin de le découper ou de combiner plusieurs fichiers ? Utilisez les outils sous la zone de dépôt.',
  ],
  article: () => `
<h2>Ce qui rend un fichier CSV « désordonné »</h2>
<p>La plupart des fichiers désordonnés ne sont pas cassés — ils sont incohérents. Le même client apparaît deux fois parce qu’une ligne a un espace en fin de nom. Les dates sont écrites de trois façons parce qu’elles viennent de trois systèmes. Les montants portent des symboles monétaires et des séparateurs de milliers qui empêchent de les additionner. Chaque problème est petit, mais ensemble ils faussent les totaux et font échouer les imports.</p>
<ul>
<li><strong>Espaces :</strong> les espaces en début, en fin ou doublés font paraître différentes des valeurs identiques.</li>
<li><strong>Doublons :</strong> des lignes répétées à l’identique, souvent dues à l’export de la même plage deux fois.</li>
<li><strong>Lignes et colonnes vides :</strong> laissées par la mise en forme du tableur.</li>
<li><strong>Dates mélangées :</strong> 03/04/2026, 2026-04-03 et 3 Apr 2026 dans la même colonne.</li>
<li><strong>Nombres en texte :</strong> « 1 250,00 € » ou « 12 % » impossibles à additionner.</li>
</ul>
<h2>Comment fonctionne chaque correction</h2>
<p>Chaque correction est une règle simple que vous pouvez lire dans le code open source. La suppression des espaces retire ceux des deux extrémités et réduit les espaces multiples. La suppression des doublons compare des lignes entières après nettoyage. L’uniformisation des dates lit les dates jour d’abord ou mois d’abord selon votre choix et les écrit au format ISO 8601 (AAAA-MM-JJ). Le nettoyage des nombres retire symboles monétaires, espaces et séparateurs de milliers uniquement quand toute la colonne semble numérique : les codes et identifiants ne sont jamais touchés.</p>
<blockquote class="note">Les zéros en tête sont conservés : une colonne de codes comme 00123 est traitée comme du texte et laissée exactement telle quelle.</blockquote>
<h2>Découper et fusionner</h2>
<p>Le découpage est utile quand un système n’accepte que des imports d’un certain nombre de lignes. La fusion fait l’inverse : des exports mensuels aux colonnes légèrement différentes deviennent un seul tableau, avec des colonnes associées par nom et une colonne facultative indiquant de quel fichier vient chaque ligne.</p>
`,
  faqs: [
    ['Mon fichier est-il envoyé ?', 'Non. Le nettoyage, le découpage et la fusion se font entièrement dans votre navigateur.'],
    ['Va-t-il modifier mes références produit ou mes identifiants ?', 'Non. Le nettoyage des nombres ne s’applique qu’aux colonnes où presque toutes les valeurs sont des nombres, et les valeurs avec des zéros en tête restent toujours du texte.'],
    ['Comment les doublons sont-ils détectés ?', 'Deux lignes sont des doublons quand toutes leurs cellules sont identiques après suppression des espaces. La première est conservée.'],
    ['Quels formats de date peut-il corriger ?', 'Les dates ISO, les dates avec barres obliques ou points (jour d’abord ou mois d’abord, au choix) et les mois écrits en toutes lettres, comme 3 avril 2026 ou April 3, 2026.'],
    ['Puis-je nettoyer un fichier Excel ?', 'Oui. La première feuille contenant des données est nettoyée, et vous pouvez télécharger le résultat en CSV ou en .xlsx.'],
    ['La fusion exige-t-elle des colonnes identiques ?', 'Non. Les colonnes sont associées par nom d’en-tête ; un fichier sans une colonne la laisse simplement vide.'],
  ],
});
