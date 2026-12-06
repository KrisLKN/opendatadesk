import { SITE } from '../layout.mjs';
import { toolPage } from './shared.mjs';

export default toolPage({
  slug: 'large-csv-viewer',
  title: `Visionneuse de gros CSV — ouvrir d’énormes fichiers CSV dans le navigateur | ${SITE}`,
  description: 'Ouvrez des fichiers CSV trop gros pour Excel. Lecture par morceaux depuis le disque : parcourez des millions de lignes, allez à n’importe quelle ligne, cherchez dans tout le fichier. Gratuit, open source, rien n’est envoyé.',
  h1: 'Visionneuse de gros CSV — ouvrez<br>d’énormes CSV dans le navigateur',
  lead: 'Pour les CSV trop gros pour un tableur ou une visionneuse classique. Le fichier est lu depuis votre disque par morceaux au lieu d’être chargé en mémoire : parcourez des millions de lignes, allez directement à une ligne et cherchez dans tout le fichier. Rien n’est envoyé.',
  scripts: ['assets/js/large-csv-viewer.js'],
  tool: () => `<label class="dropzone dz-large" data-drop="drop"><input type="file" accept=".csv,.tsv,.txt" hidden>
    <span class="dz-main small"><span class="dz-link">Choisir un gros CSV</span> ou le glisser-déposer ici</span>
    <span class="dz-sub small">.csv, .tsv ou .txt · aucune limite de taille · lu par morceaux sur votre appareil</span></label>`,
  steps: [
    'Déposez un fichier .csv, .tsv ou .txt de n’importe quelle taille. Un premier passage compte les lignes et note où commence chaque millième ligne ; une barre de progression indique l’avancement.',
    'Parcourez les lignes ou allez directement à un numéro de ligne. Seules les 100 lignes affichées sont lues dans le fichier.',
    'Cherchez un mot ou une valeur dans toutes les lignes ou dans une seule colonne, puis téléchargez les lignes trouvées dans un nouveau CSV plus petit.',
  ],
  example: {
    title: 'Exemple concret : retrouver une commande<br>dans un export de 3 Go',
    body: `<p>Un responsable logistique reçoit chaque mois l’export complet des expéditions de son transporteur : un CSV de 3 Go et plus de 18 millions de lignes. Son tableur s’arrête à environ un million de lignes et l’ordinateur se fige dès qu’il essaie de l’ouvrir en entier.</p>
<p>Il dépose le fichier dans la visionneuse de gros CSV. Le comptage des lignes prend un peu moins d’une minute, puis les premières lignes s’affichent instantanément. Il choisit la colonne du numéro de suivi, tape la référence d’un colis réclamé par un client et lance la recherche, qui parcourt tout le fichier sans jamais le charger d’un bloc.</p>
<p>Les douze lignes trouvées s’affichent avec leur numéro de ligne réel. Il les télécharge dans un petit CSV, qu’il ouvre ensuite dans l’espace de travail pour résumer les délais de livraison. Le fichier d’origine n’a jamais quitté son disque.</p>`,
    wide: true,
    figure: `<figure class="wk-fig" aria-label="Schéma : lecture d’un gros fichier par morceaux"><svg viewBox="0 0 320 240" role="img"><title>Lecture par morceaux</title><rect x="8" y="8" width="304" height="224" rx="12" fill="#f8fafc" stroke="#e2e8f0"/><g fill="#e2e8f0">${Array.from({ length: 9 }, (_, i) => `<rect x="28" y="${30 + i * 20}" width="120" height="12" rx="3"/>`).join('')}</g><rect x="24" y="106" width="128" height="40" rx="6" fill="none" stroke="#2563eb" stroke-width="2"/><path d="M160 126 H196" stroke="#2563eb" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#2563eb"/></marker></defs><rect x="204" y="96" width="92" height="60" rx="8" fill="#eff6ff" stroke="#2563eb"/><text x="250" y="122" text-anchor="middle" font-size="11" fill="#1e3a8a">100 lignes</text><text x="250" y="138" text-anchor="middle" font-size="11" fill="#1e3a8a">à l’écran</text></svg><figcaption>Seul le morceau affiché est lu sur le disque.</figcaption></figure>`,
  },
  article: (p) => `
<p class="intro">Une visionneuse de gros CSV ouvre des fichiers trop volumineux pour un tableur, en lisant le fichier par petits morceaux plutôt qu’en entier. Déposez un fichier ci-dessus : le nombre de lignes s’affiche après un seul passage et vous pouvez parcourir, sauter et chercher dans tout le fichier sans rien envoyer.</p>
<h2>Pourquoi les gros fichiers CSV font planter tableurs et visionneuses ordinaires</h2>
<p>La plupart des outils ouvrent un fichier en le chargeant entièrement en mémoire et en construisant une grille de toutes les cellules. Cela fonctionne pour quelques mégaoctets, mais un export de 2 Go contenant des dizaines de millions de cellules peut demander plusieurs fois sa taille en mémoire : l’onglet ou le programme se fige ou plante. Les tableurs de bureau s’arrêtent aussi vers un million de lignes et ignorent discrètement le reste.</p>
<div class="table-card"><div class="tc-cap">Limites courantes à l’ouverture d’un gros CSV</div>
<table><thead><tr><th>Outil</th><th>Limite habituelle</th><th>Ce qui se passe au-delà</th></tr></thead><tbody>
<tr><td>Tableur de bureau</td><td>1 048 576 lignes</td><td>Les lignes suivantes ne sont pas chargées</td></tr>
<tr><td>Tableur en ligne</td><td>Nombre fixe de cellules par fichier</td><td>L’import est refusé ou tronqué</td></tr>
<tr><td>Visionneuse CSV classique</td><td>Mémoire de l’onglet</td><td>L’onglet ralentit puis plante</td></tr>
<tr><td>Cette visionneuse</td><td>Aucune limite fixe</td><td>Le comptage initial prend simplement plus de temps</td></tr>
</tbody></table></div>
<h2>Comment cette visionneuse ouvre un fichier de n’importe quelle taille</h2>
<p>Au lieu de charger tout le fichier, elle le lit depuis votre disque par tranches de quelques mégaoctets. Au premier passage, elle se contente de compter les lignes et de mémoriser où commence chaque millième ligne. Quand vous allez à la ligne 4 200 000, elle se place directement à la position enregistrée la plus proche et ne lit que les quelques centaines de lignes suivantes. La mémoire utilisée reste faible, quelle que soit la taille du fichier.</p>
<ul>
<li>Les champs entre guillemets qui contiennent des virgules ou des retours à la ligne sont correctement gérés pendant le comptage : les numéros de ligne correspondent à de vrais enregistrements, pas à des lignes de texte.</li>
<li>Le séparateur (virgule, point-virgule, tabulation ou barre verticale) est détecté à partir des premières lignes.</li>
<li>Tout se passe en local : la page n’envoie jamais votre fichier nulle part.</li>
</ul>
<h2>Ce que vous pouvez faire avec un gros CSV ici</h2>
<p>Lire l’en-tête et les premières lignes instantanément, parcourir le fichier 100 lignes à la fois, aller à n’importe quel numéro de ligne et chercher du texte dans tout le fichier — ou dans une seule colonne. Les lignes trouvées peuvent être téléchargées dans un nouveau CSV, ce qui est souvent le moyen le plus rapide de réduire un énorme export à la partie qui vous intéresse.</p>
<h3>Ce qu’elle ne fait volontairement pas</h3>
<p>Elle ne trie pas tout le fichier et ne modifie pas les cellules : ces deux opérations exigeraient de garder toutes les lignes en mémoire, ce que cette visionneuse évite justement. Pour trier et filtrer un extrait plus petit, téléchargez les résultats et ouvrez-les dans la <a href="${p}tools/csv-viewer/">visionneuse CSV</a>.</p>
<h3>Découper un gros fichier en plusieurs parties</h3>
<p>Si vous devez transmettre un énorme CSV à un outil qui accepte moins de lignes, le <a href="${p}tools/csv-cleaner/#split">découpeur de CSV</a> le coupe en fichiers de la taille de votre choix, chacun avec sa ligne d’en-tête.</p>
<h2>Ouvrir un énorme CSV sans navigateur</h2>
<p>Si vous êtes à l’aise avec un terminal, <code>head</code>, <code>tail</code> et <code>wc -l</code> donnent un aperçu rapide de n’importe quel fichier. Des bases de données comme SQLite ou DuckDB peuvent interroger directement un gros CSV. Pour tous les autres, cette page offre le même aperçu rapide, sans rien installer.</p>
<ul>
<li><code>head -n 50 fichier.csv</code> : affiche les 50 premières lignes, en-tête compris.</li>
<li><code>tail -n 20 fichier.csv</code> : affiche les dernières lignes, utile pour vérifier qu’un export n’a pas été coupé.</li>
<li><code>wc -l fichier.csv</code> : compte les lignes de texte (attention aux retours à la ligne entre guillemets).</li>
<li><code>grep "FR75" fichier.csv &gt; extrait.csv</code> : garde seulement les lignes qui contiennent un texte.</li>
</ul>
<h2>Bonnes pratiques avec les très gros exports</h2>
<p>Quelques habitudes évitent la plupart des problèmes quand on manipule des fichiers de plusieurs gigaoctets.</p>
<ul>
<li><strong>Vérifiez la fin du fichier.</strong> Un export interrompu se termine souvent au milieu d’une ligne : allez à la dernière page et contrôlez que la dernière ligne est complète.</li>
<li><strong>Comparez le nombre de lignes.</strong> Le logiciel source indique généralement combien d’enregistrements il a exportés ; le compteur de cette visionneuse doit donner le même chiffre.</li>
<li><strong>Cherchez avant de découper.</strong> Plutôt que d’ouvrir tout le fichier, cherchez le client, la date ou la référence qui vous intéresse et téléchargez uniquement ces lignes.</li>
<li><strong>Gardez l’original intact.</strong> Travaillez sur des extraits ; le fichier source reste votre référence en cas de doute.</li>
<li><strong>Résumez plutôt que de lire.</strong> Pour obtenir des totaux, des moyennes ou des tendances, déposez un extrait dans l’<a href="${p}workspace/">espace de travail</a>, qui calcule le profil de chaque colonne.</li>
</ul>
<h3>Et si le fichier est compressé ?</h3>
<p>Les exports volumineux arrivent souvent en .zip ou .gz. Décompressez-les d’abord avec l’outil de votre système (clic droit → Extraire), puis déposez le fichier .csv obtenu. La lecture par morceaux ne fonctionne que sur un fichier texte non compressé.</p>
`,
  faqs: [
    ['Quelle taille de fichier CSV puis-je ouvrir ?', 'Il n’y a pas de limite fixe : le fichier est lu par morceaux, donc les fichiers de plusieurs gigaoctets fonctionnent. Le comptage des lignes prend plus de temps pour les gros fichiers.'],
    ['Peut-elle ouvrir un CSV de plus de 1 048 576 lignes ?', 'Oui. Des millions de lignes ne posent aucun problème, car seules les lignes affichées sont gardées en mémoire.'],
    ['Mon fichier est-il envoyé à un serveur ?', 'Non. Il est lu depuis votre disque par votre navigateur ; rien ne passe par le réseau.'],
    ['Pourquoi mon tableur dit-il que le fichier n’a pas été chargé entièrement ?', 'Les tableurs s’arrêtent vers un million de lignes. Cette visionneuse n’a pas cette limite.'],
    ['La visionneuse gère-t-elle les retours à la ligne dans les champs entre guillemets ?', 'Oui. Les guillemets sont suivis pendant le comptage, donc un retour à la ligne dans une valeur entre guillemets ne crée pas de nouvelle ligne.'],
    ['Quels séparateurs et encodages fonctionnent ?', 'Virgule, point-virgule, tabulation et barre verticale, en UTF-8 (avec ou sans marque d’ordre des octets).'],
    ['Pourquoi les numéros de ligne diffèrent-ils de ceux de mon éditeur de texte ?', 'Les numéros comptent des enregistrements. Un enregistrement avec un retour à la ligne entre guillemets occupe deux lignes de texte mais une seule ligne de données.'],
    ['Combien de résultats de recherche puis-je télécharger ?', 'Tous : les lignes trouvées sont rassemblées pendant le parcours du fichier et enregistrées dans un nouveau CSV.'],
  ],
});
