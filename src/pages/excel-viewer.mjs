import { SITE } from '../layout.mjs';
import { toolPage, dropzone } from './shared.mjs';

export default toolPage({
  slug: 'excel-viewer',
  title: `Visionneuse Excel — ouvrir un fichier XLSX en ligne sans Office | ${SITE}`,
  description: 'Ouvrez vos classeurs .xlsx, .xls et .ods dans le navigateur : changez de feuille, triez et cherchez. Gratuit, open source, rien n’est envoyé.',
  h1: 'Visionneuse Excel — ouvrez vos<br>fichiers Excel sans Office',
  lead: 'Consultez n’importe quel classeur Excel dans votre navigateur : passez d’une feuille à l’autre, triez et cherchez, sans licence Office. Le fichier ne quitte jamais votre appareil.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/excel-viewer.js'],
  tool: (p) => `${dropzone({ accept: '.xlsx,.xls,.xlsm,.xlsb,.ods', sub: 'Déposez un classeur .xlsx, .xls, .xlsm, .xlsb ou .ods', max: '20 Mo max.' })}
    <div class="alt-row"><span>Pas de fichier sous la main ?</span><button class="btn-line" data-sample>Essayer un fichier d’exemple</button></div>
    <p class="hint">L’exemple est un classeur de trois feuilles de données fictives d’une boutique, généré dans votre navigateur.</p>
    <p class="hint muted">Les macros ne s’exécutent jamais : la visionneuse lit uniquement les valeurs des cellules. Besoin des feuilles en CSV ? Utilisez le <a href="${p}tools/excel-to-csv/">convertisseur Excel vers CSV</a>.</p>`,
  steps: [
    'Déposez un classeur .xlsx, .xls, .xlsm, .xlsb ou .ods (jusqu’à 20 Mo), ou essayez le classeur d’exemple — chaque feuille contenant des données devient un onglet.',
    'Triez, cherchez et lisez chaque feuille comme un tableau propre, avec les dates affichées comme des dates. Téléchargez n’importe quelle feuille en CSV.',
    'Besoin d’un résumé d’une feuille ? Cliquez sur « Analyser dans l’espace » pour profiler la feuille ouverte et construire un rapport imprimable, toujours dans votre navigateur.',
  ],
  example: {
    title: 'Exemple concret : lire un classeur<br>fournisseur multi-feuilles sans Office',
    body: `<p>Un acheteur d’une petite boutique reçoit d’un fournisseur une liste de prix au format .xlsx, avec trois feuilles : prix actuels, articles arrêtés et conditions de livraison. Son ordinateur portable n’a pas de suite bureautique, et envoyer la liste de prix confidentielle d’un fournisseur à un convertisseur en ligne est exclu.</p>
<p>Il dépose le classeur dans la visionneuse Excel. Chaque feuille apparaît dans son propre onglet. Sur la feuille des prix, il trie par prix unitaire, cherche les références qu’il commande le plus et vérifie les quantités minimales de commande. Les dates de la feuille de livraison s’affichent comme de vraies dates et non comme des numéros de série.</p>
<p>Il exporte la feuille des prix en CSV pour la charger dans le logiciel de sa boutique, puis l’ouvre dans l’espace de travail pour voir l’évolution moyenne des prix par catégorie. Le fichier n’a jamais quitté son ordinateur.</p>`,
  },
  article: (p) => `
<p class="intro">Une visionneuse Excel ouvre un classeur et affiche ses feuilles sous forme de tableaux, sans avoir besoin du programme qui a créé le fichier. Déposez un fichier .xlsx ci-dessus : chaque feuille contenant des données apparaît dans un onglet que vous pouvez trier et parcourir, le tout lu entièrement dans votre navigateur.</p>
<p class="intro">C’est la solution la plus rapide quand vous devez simplement lire un classeur reçu par e-mail, vérifier un export ou consulter une liste de prix sans installer de suite bureautique ni confier le fichier à un service en ligne.</p>
<h2>Comment ouvrir un fichier .xlsx ou .xls sans Excel</h2>
<p>Il existe plusieurs façons gratuites d’ouvrir un classeur sans licence bureautique ; elles diffèrent surtout par ce qu’elles font de votre fichier. Les suites de bureau comme LibreOffice ouvrent presque tout mais doivent être installées. Les tableurs en ligne ouvrent bien les classeurs mais exigent un compte et un envoi. Une visionneuse dans le navigateur comme celle-ci n’a besoin ni de l’un ni de l’autre : le fichier est lu sur votre machine.</p>
<div class="table-card"><div class="tc-cap">Façons d’ouvrir un classeur Excel sans Office</div>
<table><thead><tr><th>Méthode</th><th>Idéal pour</th><th>Attention à</th></tr></thead><tbody>
<tr><td>Cette visionneuse</td><td>Lire et vérifier vite, sans installation ni compte</td><td>Lecture seule ; pas de recalcul des formules</td></tr>
<tr><td>Suite bureautique gratuite</td><td>Modifier et enregistrer dans le même format</td><td>Installation nécessaire ; mise en page parfois légèrement différente</td></tr>
<tr><td>Tableur en ligne</td><td>Partager et travailler à plusieurs</td><td>Le fichier est stocké sur le serveur de quelqu’un d’autre</td></tr>
<tr><td>Application mobile</td><td>Un coup d’œil rapide en déplacement</td><td>Peu pratique pour les feuilles larges</td></tr>
</tbody></table></div>
<ul>
<li><strong>Cette visionneuse :</strong> la plus rapide pour lire et vérifier ; rien à installer, aucun compte, rien n’est envoyé.</li>
<li><strong>Une suite bureautique gratuite :</strong> la meilleure si vous devez modifier puis enregistrer dans le même format.</li>
<li><strong>Un tableur en ligne :</strong> pratique pour partager, mais le fichier est hébergé sur un serveur tiers.</li>
<li><strong>Les applications pour téléphone :</strong> suffisantes pour un aperçu, malcommodes pour les feuilles larges.</li>
</ul>
<h2>Ce qu’une visionneuse XLSX peut afficher — et ce qu’elle ne peut pas</h2>
<p>Un classeur enregistre la dernière valeur calculée de chaque cellule à côté de sa formule. Une visionneuse lit ces valeurs enregistrées : vous voyez exactement ce que l’auteur voyait lors de son dernier enregistrement. Elle ne recalcule pas, n’applique pas les couleurs de mise en forme conditionnelle et ne dessine ni graphiques ni tableaux croisés dynamiques.</p>
<h3>Pourquoi une formule affiche une valeur sans se mettre à jour</h3>
<p>Comme la visionneuse affiche le résultat enregistré, rien ne la fera se mettre à jour. Si un classeur a été enregistré avec le calcul en mode manuel, les valeurs stockées peuvent être périmées — ouvrez-le dans un tableur complet et recalculez si les chiffres semblent dépassés.</p>
<h3>Dates, nombres et formats</h3>
<p>En interne, Excel stocke une date comme un nombre de jours écoulés depuis 1900. La visionneuse lit le format associé à chaque cellule et affiche les dates comme des dates, les pourcentages comme des pourcentages et les montants avec leurs décimales. Les formats personnalisés très particuliers peuvent toutefois s’afficher un peu différemment.</p>
<h3>Cellules fusionnées et feuilles masquées</h3>
<p>Les cellules fusionnées sont affichées dans leur première cellule, les autres restant vides, ce qui rend le tableau plus facile à trier. Les feuilles masquées qui contiennent des données apparaissent aussi dans les onglets, pour que rien ne vous échappe.</p>
<h2>Est-il sûr d’ouvrir un classeur inconnu ?</h2>
<p>Les classeurs peuvent contenir des macros, et les macros sont du code. Cette visionneuse ne les exécute jamais : elle lit uniquement les valeurs des cellules, donc un fichier .xlsm est aussi sûr à consulter ici qu’un simple .xlsx. Les liens externes et les objets incorporés sont également ignorés.</p>
<blockquote class="note">Si quelqu’un vous envoie un classeur inattendu, le consulter d’abord ici vous permet de voir son contenu sans laisser la moindre macro s’exécuter.</blockquote>
<h2>Visionneuse, tableur ou analyse : de quoi avez-vous besoin ?</h2>
<p>Utilisez la visionneuse pour lire et vérifier. Utilisez un tableur pour modifier et enregistrer. Utilisez l’<a href="${p}workspace/">espace de travail</a> quand vous voulez résumer les chiffres — totaux, moyennes, tendances et graphique — et les transformer en rapport imprimable. Et si vous devez transmettre les données à un autre logiciel, le <a href="${p}tools/excel-to-csv/">convertisseur Excel vers CSV</a> exporte chaque feuille avec le séparateur de votre choix.</p>
`,
  faqs: [
    ['Comment ouvrir un fichier Excel en ligne sans Office ?', 'Déposez-le dans la zone ci-dessus. Chaque feuille est lue par votre navigateur et affichée sous forme de tableau ; rien n’est envoyé et aucun compte n’est nécessaire.'],
    ['Les classeurs à plusieurs feuilles sont-ils pris en charge ?', 'Oui. Chaque feuille contenant des données devient un onglet au-dessus du tableau.'],
    ['Les formules sont-elles calculées ?', 'La visionneuse affiche la valeur qu’avait chaque formule lors du dernier enregistrement du classeur. Elle ne recalcule pas.'],
    ['Quels fichiers Excel peut-elle ouvrir, et de quelle taille ?', 'Les fichiers .xlsx, .xls, .xlsm, .xlsb et .ods jusqu’à 20 Mo.'],
    ['Cette visionneuse ouvre-t-elle aussi les anciens fichiers .xls ?', 'Oui, l’ancien format binaire .xls est également pris en charge.'],
    ['Pourquoi mes cellules de formule affichent-elles une valeur sans se recalculer ?', 'La visionneuse lit uniquement les résultats enregistrés. Ouvrez le fichier dans un tableur et recalculez si les valeurs semblent périmées.'],
    ['Ouvrir un fichier Excel dans le navigateur protège-t-il des virus de macro ?', 'Oui. Les macros ne sont jamais exécutées ici : seules les valeurs des cellules sont lues.'],
    ['Puis-je ouvrir un fichier .xlsx sur un Chromebook ou sous Linux ?', 'Oui. Tout navigateur récent fonctionne, sans rien installer.'],
    ['Pourquoi la visionneuse affiche-t-elle des nombres différents de mon tableur ?', 'Le plus souvent à cause du format des nombres : la visionneuse reprend le format enregistré quand c’est possible, mais les formats personnalisés peuvent légèrement différer.'],
    ['Comment convertir un fichier Excel en CSV sans Excel ?', 'Utilisez le bouton de téléchargement de chaque feuille ici, ou le convertisseur Excel vers CSV pour choisir le séparateur et le format des dates.'],
  ],
});
