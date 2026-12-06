import { SITE } from '../layout.mjs';
import { toolPage, dropzone } from './shared.mjs';

export default toolPage({
  slug: 'pdf-to-excel',
  title: `PDF vers Excel — extraire gratuitement les tableaux d’un PDF, sans envoi | ${SITE}`,
  description: 'Extrayez les tableaux de relevés bancaires, factures et rapports PDF vers Excel ou CSV. Tout se passe dans votre navigateur ; rien n’est envoyé. Gratuit et open source.',
  h1: 'PDF vers Excel — extrayez<br>les tableaux de n’importe quel PDF',
  lead: 'Déposez un relevé, une facture ou un rapport PDF et récupérez ses tableaux en lignes et colonnes à télécharger en Excel ou en CSV. Le texte est lu dans votre navigateur : le PDF ne quitte jamais votre appareil.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/pdf-to-excel.mjs'],
  tool: () => `${dropzone({ accept: '.pdf,application/pdf', sub: 'Déposez un fichier .pdf contenant du texte (pas une image numérisée)', max: '25 Mo max.' })}
    <p class="hint muted">Les PDF numérisés sont des images de texte et nécessitent une reconnaissance de caractères (OCR), que cet outil ne fait pas. Les PDF numériques — exportés d’un logiciel bancaire, comptable ou de reporting — fonctionnent le mieux.</p>`,
  steps: [
    'Déposez un PDF numérique (jusqu’à 25 Mo). Chaque page est lue dans votre navigateur et les mots sont regroupés en lignes selon leur position.',
    'Les lignes sont découpées en colonnes là où les espaces s’alignent. Choisissez les pages et la largeur d’espace qui ouvre une nouvelle colonne, puis prévisualisez le tableau.',
    'Téléchargez le tableau en .xlsx ou en CSV — une feuille par page, ou toutes les pages réunies dans un seul tableau.',
  ],
  article: (p) => `
<h2>Comment fonctionne l’extraction de tableaux PDF</h2>
<p>Un PDF ne contient pas de tableaux — il contient des morceaux de texte avec une position x et y sur la page. Pour reconstruire un tableau, les mots qui partagent la même ligne de base sont regroupés en une ligne, puis chaque ligne est découpée en cellules partout où un grand espace horizontal apparaît. Les colonnes sont alignées d’une ligne à l’autre par leur bord gauche, pour qu’un nombre tombe toujours sous son en-tête.</p>
<ul>
<li><strong>Fonctionne bien :</strong> relevés bancaires et de carte, factures, listes de prix, rapports exportés.</li>
<li><strong>Demande un ajustement :</strong> les tableaux dont une cellule contient du texte sur plusieurs lignes — augmentez le réglage d’espace ou fusionnez les lignes après téléchargement.</li>
<li><strong>Ne fonctionne pas :</strong> les documents papier numérisés enregistrés comme images, qui ne contiennent aucun texte à lire.</li>
</ul>
<h2>Nettoyer le résultat</h2>
<p>Les relevés contiennent souvent des en-têtes, des pieds de page et des totaux de page mêlés aux lignes. Après le téléchargement, ouvrez le fichier dans le <a href="${p}tools/csv-cleaner/">nettoyeur CSV</a> pour supprimer les lignes vides, uniformiser les dates et transformer des montants comme « 1 250,00 CR » en nombres simples.</p>
`,
  faqs: [
    ['Mon PDF est-il envoyé ?', 'Non. Le PDF est lu par votre navigateur grâce à la bibliothèque open source PDF.js ; rien n’est envoyé nulle part.'],
    ['Peut-il lire les PDF numérisés ?', 'Non. Les numérisations sont des images et nécessitent un OCR. Seuls les PDF contenant du vrai texte peuvent être convertis.'],
    ['Conserve-t-il plusieurs pages ?', 'Oui. Téléchargez une feuille par page, ou toutes les pages empilées dans un seul tableau.'],
    ['Pourquoi certaines colonnes sont-elles mal fusionnées ou découpées ?', 'La détection des colonnes repose sur les espaces entre les mots. Ajustez le réglage d’espace jusqu’à ce que l’aperçu soit aligné.'],
    ['Y a-t-il une limite de pages ?', 'Pas de limite fixe ; les PDF très longs prennent juste un peu plus de temps à lire.'],
  ],
});
