import { SITE } from '../layout.mjs';
import { toolPage, dropzone } from './shared.mjs';

export default toolPage({
  slug: 'excel-to-csv',
  title: `Convertisseur Excel vers CSV (et CSV vers Excel) — gratuit, dans votre navigateur | ${SITE}`,
  description: 'Convertissez n’importe quelle feuille Excel en CSV, ou un CSV en .xlsx. Choisissez le séparateur, le format des nombres et des dates, prévisualisez, téléchargez. Gratuit, open source, rien n’est envoyé.',
  h1: 'Convertisseur Excel vers CSV<br>(et CSV vers Excel)',
  lead: 'Transformez n’importe quelle feuille d’un classeur Excel en CSV propre, ou un CSV en fichier .xlsx. Choisissez la feuille, le séparateur et l’écriture des nombres et des dates, prévisualisez le résultat et téléchargez. Le fichier ne quitte jamais votre navigateur.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/excel-to-csv.js'],
  tool: () => `<div class="mode-tabs" role="tablist"><button role="tab" class="mode on" aria-selected="true" data-mode="x2c">Excel → CSV</button><button role="tab" class="mode" aria-selected="false" data-mode="c2x">CSV → Excel</button></div>
    ${dropzone({ accept: '.xlsx,.xlsm,.xls,.xlsb,.ods', sub: 'Déposez un classeur .xlsx, .xlsm, .xls, .xlsb ou .ods', max: '10 Mo max.' })}
    <p class="hint left muted" data-mode-note>Excel .xlsx, .xlsm, .xls ou .xlsb, ou OpenDocument .ods, jusqu’à 10 Mo. Les macros ne sont jamais exécutées.</p>`,
  steps: [
    'Déposez un classeur .xlsx, .xlsm, .xls, .xlsb ou .ods (jusqu’à 10 Mo). Chaque feuille contenant des données est listée avec sa taille.',
    'Choisissez le séparateur (virgule, point-virgule ou tabulation), si les nombres gardent leur format de tableur et si les dates sont écrites au format ISO 8601. Prévisualisez le CSV.',
    'Téléchargez un CSV par feuille. Dans l’autre sens ? Passez en mode CSV → Excel, déposez un CSV et téléchargez un .xlsx.',
  ],
  example: {
    title: 'Exemple concret : préparer un fichier<br>comptable pour un logiciel français',
    body: `<p>Une comptable reçoit le grand livre d’un client sous forme de classeur Excel de quatre feuilles, une par trimestre. Son logiciel de comptabilité n’accepte que des CSV séparés par des points-virgules, avec des dates au format AAAA-MM-JJ, et le classeur contient des montants affichés avec le symbole euro.</p>
<p>Elle dépose le classeur dans le convertisseur. Les quatre feuilles sont listées avec leur nombre de lignes. Elle choisit le point-virgule comme séparateur, des nombres bruts sans symbole monétaire et des dates ISO, puis vérifie l’aperçu : les montants s’écrivent 1234.5 et les dates 2026-03-31.</p>
<p>Elle télécharge les quatre CSV d’un seul clic et les importe sans erreur. Comme la conversion se fait dans le navigateur, les données financières du client ne sont passées par aucun serveur.</p>`,
  },
  article: (p) => `
<p class="intro">Un convertisseur Excel vers CSV transforme chaque feuille d’un classeur en fichier texte simple que n’importe quel logiciel, base de données ou langage de programmation sait lire. Déposez un classeur ci-dessus, choisissez vos options et téléchargez un CSV par feuille, sans rien envoyer.</p>
<h2>Comment convertir Excel en CSV dans un tableur</h2>
<p>Tous les tableurs savent enregistrer une feuille en CSV, mais chacun n’enregistre que la feuille active et fait ses propres choix de séparateur et d’encodage. Dans un tableur de bureau, utilisez « Enregistrer sous » et choisissez « CSV UTF-8 ». Dans un tableur en ligne, utilisez Télécharger → CSV. Dans LibreOffice, choisissez Enregistrer sous → Texte CSV et réglez le jeu de caractères et le séparateur dans la fenêtre qui suit.</p>
<p>Ce convertisseur fait le même travail dans votre navigateur, pour toutes les feuilles à la fois, et vous laisse choisir chaque détail explicitement.</p>
<div class="table-card"><div class="tc-cap">Enregistrer en CSV selon le logiciel</div>
<table><thead><tr><th>Logiciel</th><th>Commande</th><th>Piège</th></tr></thead><tbody>
<tr><td>Tableur de bureau</td><td>Enregistrer sous → CSV UTF-8</td><td>Seule la feuille active est enregistrée</td></tr>
<tr><td>Tableur en ligne</td><td>Fichier → Télécharger → CSV</td><td>Le fichier doit d’abord être envoyé en ligne</td></tr>
<tr><td>LibreOffice</td><td>Enregistrer sous → Texte CSV</td><td>Séparateur et encodage à régler à chaque fois</td></tr>
<tr><td>Ce convertisseur</td><td>Déposer → Télécharger tout</td><td>Lecture seule des valeurs : pas de recalcul</td></tr>
</tbody></table></div>
<h2>Virgule, point-virgule ou tabulation : choisir un séparateur</h2>
<p>La virgule est la norme et le choix le plus sûr par défaut. Choisissez le point-virgule si le fichier sera ouvert par un logiciel configuré pour un pays où la virgule sert de séparateur décimal, comme la France. Choisissez la tabulation quand les valeurs contiennent beaucoup de virgules et de points-virgules, par exemple des adresses ou du texte libre.</p>
<h2>Valeurs formatées, nombres bruts et dates ISO</h2>
<p>Une cellule peut contenir 1234,5 mais afficher « 1 234,50 € ». La sortie formatée écrit ce que vous voyez dans le tableur ; la sortie brute écrit le nombre sous-jacent. Les dates peuvent être écrites telles qu’affichées ou au format ISO 8601 (2026-07-01), que toutes les bases de données et tous les langages de programmation lisent sans ambiguïté.</p>
<h3>Que choisir</h3>
<ul>
<li>Pour importer dans un autre système ou une base de données : nombres bruts et dates ISO.</li>
<li>Pour qu’une personne le lise dans un éditeur de texte ou un e-mail : valeurs formatées.</li>
</ul>
<h2>Caractères accentués et option BOM UTF-8</h2>
<p>Les fichiers CSV de ce convertisseur sont en UTF-8. Certaines anciennes versions de tableurs ne détectent l’UTF-8 que si le fichier commence par une marque d’ordre des octets : activez « Ajouter le BOM » si les lettres accentuées apparaissent brouillées quand vous rouvrez le fichier.</p>
<h2>Convertir un CSV en Excel sans perdre les zéros en tête</h2>
<p>En mode CSV → Excel, toute valeur qui ressemble à un code — un nombre avec des zéros en tête ou de plus de 15 chiffres — est enregistrée comme texte dans le fichier .xlsx : codes postaux, identifiants et numéros de téléphone sont préservés. Pour simplement lire un CSV, la <a href="${p}tools/csv-viewer/">visionneuse CSV</a> est plus rapide.</p>
<h3>Vérifier le résultat avant de l’envoyer</h3>
<ul>
<li>Comparez le nombre de lignes affiché pour chaque feuille avec celui du classeur d’origine.</li>
<li>Regardez l’aperçu : les montants, les dates et les codes doivent avoir l’allure attendue par le logiciel qui les recevra.</li>
<li>Ouvrez le CSV dans la <a href="${p}tools/csv-viewer/">visionneuse CSV</a> pour vérifier les colonnes sans risque de reformatage.</li>
</ul>
`,
  faqs: [
    ['La conversion en CSV conserve-t-elle toutes les feuilles ?', 'Un CSV ne peut contenir qu’une seule feuille : chaque feuille est donc téléchargée dans son propre fichier CSV.'],
    ['Que deviennent les formules, la mise en forme et les graphiques ?', 'Les formules deviennent leurs dernières valeurs enregistrées. Couleurs, polices et graphiques ne font pas partie du format CSV et sont ignorés.'],
    ['Le passage de CSV à Excel conserve-t-il les zéros en tête et les longs identifiants ?', 'Oui. Les valeurs qui ressemblent à des codes sont enregistrées comme texte, donc aucun chiffre n’est perdu.'],
    ['Puis-je convertir plusieurs feuilles à la fois ?', 'Oui. Chaque feuille est listée avec son propre bouton de téléchargement, plus un bouton pour toutes les télécharger.'],
    ['Y a-t-il une limite de taille ?', 'Les classeurs jusqu’à 10 Mo. Pour d’énormes CSV, utilisez la visionneuse de gros CSV.'],
    ['Fonctionne-t-il avec les fichiers .xlsm, .xlsb et .ods ?', 'Oui, et les macros des fichiers .xlsm ne sont jamais exécutées.'],
    ['Les feuilles et lignes masquées sont-elles incluses ?', 'Oui. Les feuilles masquées sont listées et signalées ; les lignes masquées sont incluses dans le CSV.'],
    ['Que deviennent les cellules fusionnées ?', 'La valeur est écrite dans la première cellule de la zone fusionnée ; les autres cellules restent vides.'],
  ],
});
