import { SITE } from '../layout.mjs';
import { toolPage, dropzone } from './shared.mjs';

export default toolPage({
  slug: 'csv-viewer',
  title: `Visionneuse CSV — ouvrir un fichier CSV en ligne gratuitement, sans envoi | ${SITE}`,
  description: 'Ouvrez un fichier CSV en ligne sous forme de tableau triable et consultable, jusqu’à 50 Mo. Tout se passe dans votre navigateur. Gratuit, open source, sans inscription.',
  h1: 'Visionneuse CSV — ouvrez<br>vos fichiers CSV en ligne',
  lead: 'Déposez un CSV et lisez-le sous forme de tableau propre, triable et consultable. Le fichier ne quitte jamais votre appareil — la lecture se fait entièrement dans votre navigateur.',
  scripts: ['assets/js/csv-viewer.js'],
  tool: (p) => `${dropzone({ accept: '.csv,.tsv,.txt', sub: 'Déposez un fichier .csv ou .tsv', max: '50 Mo max.' })}
    <div class="alt-row"><span>Pas de fichier sous la main ?</span><button class="btn-line" data-sample>Essayer un fichier d’exemple</button><button class="btn-line" data-paste>Coller du texte CSV</button></div>
    <div class="paste-box" data-paste-box hidden><textarea rows="6" placeholder="nom,ville,montant&#10;Ana,Lisbonne,120"></textarea><button class="btn-dark" data-paste-go>Afficher le tableau</button></div>
    <p class="hint">L’exemple contient 260 commandes fictives, générées dans votre navigateur.</p>
    <p class="hint muted">Plus de 50 Mo ? Ouvrez-le dans la <a href="${p}tools/large-csv-viewer/">visionneuse de gros CSV</a>, sans limite de taille.</p>`,
  steps: [
    'Déposez un fichier .csv ou .tsv (jusqu’à 50 Mo) dans la zone, collez du texte CSV ou essayez le fichier d’exemple — sans inscription, sans envoi.',
    'Vérifiez le nombre de lignes et de colonnes, le séparateur et la taille du fichier, puis triez n’importe quelle colonne, cherchez dans les lignes et parcourez le fichier page par page.',
    'Besoin d’un résumé plutôt que d’un tableau ? Cliquez sur « Analyser dans l’espace » au-dessus du tableau. L’espace de travail profile chaque colonne et construit un rapport imprimable — toujours sur votre appareil.',
  ],
  example: {
    title: 'Exemple concret : vérifier un export<br>de contacts de 12 Mo avant import',
    body: `<p>Une responsable de newsletter exporte 40 000 contacts de son outil d’envoi au format CSV et doit s’assurer que le fichier est propre avant de le transférer dans un nouveau gestionnaire de contacts. L’ouvrir dans un tableur risquerait de supprimer les zéros en tête des codes postaux et de reformater les numéros de téléphone : elle dépose donc le fichier dans la visionneuse CSV.</p>
<p>Le tableau complet s’affiche dans le navigateur. Elle trie la colonne de date d’inscription pour voir les contacts les plus récents, cherche un nom de domaine d’entreprise pour repérer les adresses de test internes et parcourt les pages pour confirmer que la ligne d’en-tête et le nombre de colonnes correspondent à ce qu’attend l’écran d’import. Comme la lecture est locale, la liste reste sur son ordinateur, ce qui compte quand le fichier contient des adresses e-mail personnelles.</p>
<p>La ligne d’informations sous le nom du fichier confirme ce que la visionneuse a lu : le nombre de lignes, le nombre de colonnes, le séparateur détecté et la taille de 12 Mo.</p>
<p>Une fois le fichier validé, elle clique sur « Analyser dans l’espace ». L’espace de travail profile chaque colonne — combien d’adresses sont vides, quelles sources apportent le plus d’inscriptions, comment les inscriptions ont évolué mois par mois — et présente le tout dans un rapport à imprimer pour l’équipe. Rien n’est envoyé nulle part, à aucun moment.</p>`,
  },
  article: (p) => `
<p class="intro">Une visionneuse CSV ouvre un fichier de valeurs séparées par des virgules et l’affiche sous forme de tableau lisible, avec lignes, colonnes et en-têtes, sans l’importer dans un tableur qui pourrait modifier vos données en silence. Pour ouvrir un CSV en ligne, déposez-le dans une visionneuse comme celle ci-dessus : elle lit le fichier sur votre propre machine et affiche en quelques secondes une grille triable et consultable, sans rien envoyer.</p>
<p class="intro">Bien souvent, c’est tout ce qu’il vous faut : lire un fichier, confirmer ses colonnes ou vérifier qu’un export est correct avant de le transmettre à un autre système ou à un collègue. Consulter n’est ni modifier ni analyser ; le bon outil dépend donc de laquelle de ces trois tâches vous accomplissez.</p>
<h2>Toutes les façons d’ouvrir un fichier CSV, comparées</h2>
<p>Il existe cinq façons réalistes d’ouvrir un CSV, et la meilleure dépend de ce que vous voulez faire : le lire, le modifier ou calculer avec. La lecture est le besoin le plus courant, et celui que l’on complique le plus en sortant un tableur complet alors qu’une visionneuse serait plus rapide et plus sûre.</p>
<p>Le compromis est simple : les outils faits pour modifier et calculer sont précisément ceux qui risquent le plus de changer votre fichier à l’ouverture. Une visionneuse qui se contente d’afficher les données ne peut pas les abîmer.</p>
<div class="table-card"><div class="tc-cap">Façons d’ouvrir un CSV, avec le piège de chacune</div>
<table><thead><tr><th>Méthode</th><th>Idéal pour</th><th>Attention à</th></tr></thead><tbody>
<tr><td>Visionneuse CSV dans le navigateur (cette page)</td><td>Lire ou vérifier n’importe quel CSV vite, sans installation, en toute confidentialité</td><td>Lecture seule ; au-delà de 50 Mo, utilisez la visionneuse de gros CSV</td></tr>
<tr><td>Tableur de bureau</td><td>Modifier et utiliser des formules dans une grille familière</td><td>Modifie en silence zéros en tête, dates et identifiants longs ; environ un million de lignes au maximum</td></tr>
<tr><td>Tableur en ligne</td><td>Partager et travailler à plusieurs</td><td>Limite de cellules par fichier ; mêmes risques de reformatage à l’import</td></tr>
<tr><td>Éditeur de texte</td><td>Voir les séparateurs, guillemets et l’encodage bruts</td><td>Pas de vue en tableau ; les fichiers larges sont difficiles à lire</td></tr>
<tr><td>Outils en ligne de commande</td><td>Jeter un œil à d’énormes fichiers et automatiser</td><td>Demande d’être à l’aise avec le terminal ; pas de tri à la souris</td></tr>
</tbody></table></div>
<blockquote class="note">Règle simple : si vous voulez seulement voir le contenu du fichier, utilisez une visionneuse. Ne l’ouvrez dans un tableur que si vous comptez vraiment modifier ou calculer, et attendez-vous à ce que certaines valeurs soient reformatées.</blockquote>
<h2>Pourquoi les tableurs abîment les fichiers CSV (et comment en ouvrir un proprement)</h2>
<p>Un tableur traite un CSV comme du texte brut et devine le type de chaque colonne dès l’ouverture : il réécrit donc les valeurs qu’il prend pour des nombres ou des dates, même si vous ne touchez à aucune cellule. Un CSV ne contenant aucune information de format, cette supposition est définitive : enregistrez le fichier et les caractères d’origine sont perdus.</p>
<p>Les tableurs ont aussi une limite fixe d’environ un million de lignes. Ouvrez un CSV plus long et seule la première partie se charge, souvent avec un avertissement facile à ignorer. Voici les dégâts les plus fréquents :</p>
<h3>Ce qui change quand un tableur ouvre un CSV</h3>
<ul>
<li>Les zéros en tête disparaissent : 02116 devient 2116, ce qui casse codes postaux, références produit et numéros de compte.</li>
<li>Les grands nombres passent en notation scientifique : un identifiant de commande à 12 chiffres comme 105000000001 s’affiche 1,05E+11 et les derniers chiffres sont perdus.</li>
<li>Un texte qui ressemble à une date est définitivement converti en date.</li>
<li>L’encodage est deviné : un fichier UTF-8 sans marque d’ordre des octets peut être lu avec un ancien jeu de caractères, ce qui brouille les lettres accentuées.</li>
<li>Les lignes au-delà de la limite sont supprimées : un fichier tronqué a l’air complet.</li>
</ul>
<h3>Comment ouvrir un CSV sans dégâts</h3>
<p>Au lieu de double-cliquer sur un CSV, utilisez la fonction d’import du tableur, marquez les colonnes à risque comme Texte et choisissez l’encodage UTF-8 avant de charger. Plus simple encore : lisez-le dans une visionneuse qui ne reformate jamais les valeurs, et ne l’ouvrez dans un tableur que lorsque vous devez vraiment modifier quelque chose. Chaque caractère reste alors exactement tel qu’il a été écrit.</p>
<blockquote class="note">L’exemple le plus connu vient de la recherche : des noms de gènes comme SEPT1 et MARCH1 étaient si souvent transformés en dates par les tableurs que le comité de nomenclature a fini par les renommer. Si cela peut modifier des travaux publiés, cela peut modifier votre export.</blockquote>
<h2>Problèmes de séparateur et d’encodage, et comment les corriger</h2>
<p>Si un CSV s’ouvre en une seule colonne très large, ou affiche des caractères étranges à la place des lettres accentuées, c’est le séparateur ou l’encodage qui est en cause — pas un fichier cassé. Voici les quatre problèmes derrière presque tous les CSV illisibles :</p>
<ul>
<li>Points-virgules au lieu de virgules : les exports des pays où la virgule sert de séparateur décimal (comme la France) utilisent souvent le point-virgule. Une visionneuse qui détecte le séparateur les lit sans problème.</li>
<li>Tabulations au lieu de virgules : un fichier séparé par des tabulations (.tsv) suit la même logique avec un autre séparateur. Cette visionneuse le gère directement.</li>
<li>Champs entre guillemets : une valeur qui contient une virgule ou un retour à la ligne est entourée de guillemets doubles. Découper chaque ligne sur les virgules casse ces lignes ; un vrai analyseur respecte les guillemets.</li>
<li>UTF-8 et la marque d’ordre des octets : un marqueur invisible au tout début de certains fichiers. Mal géré, il ajoute des caractères bizarres devant le premier en-tête.</li>
</ul>
<h3>La ligne cachée sep=</h3>
<p>Certains programmes écrivent une première ligne comme <code>sep=;</code> dans un CSV pour indiquer le séparateur à un tableur précis. Ce tableur masque la ligne, mais les autres outils l’affichent comme une première ligne étrange qui décale vos en-têtes. Si vous la voyez, supprimez-la et le fichier se lit normalement.</p>
<h2>Ouvrir de gros fichiers CSV sans bloquer le navigateur</h2>
<p>Cette visionneuse charge tout le fichier en mémoire pour pouvoir trier et rechercher dans chaque ligne, d’où la limite de 50 Mo : un fichier de cette taille peut déjà contenir des centaines de milliers de lignes. Au-delà, tout trier dans un seul onglet devient lent, et une autre approche fonctionne mieux.</p>
<p>Quand un fichier est vraiment volumineux, lisez-le par morceaux ou utilisez un outil conçu pour la taille plutôt que de lutter contre la limite de mémoire.</p>
<ul>
<li>Utilisez la <a href="${p}tools/large-csv-viewer/">visionneuse de gros CSV</a> : elle lit le fichier par morceaux et non d’un bloc, sans limite de taille ; vous pouvez parcourir chaque ligne, aller à un numéro de ligne et télécharger les lignes trouvées dans un CSV plus petit.</li>
<li>Jetez un œil en ligne de commande : <code>head -n 100 fichier.csv</code> affiche les premières lignes et <code>wc -l fichier.csv</code> donne le nombre exact de lignes (moins une pour l’en-tête).</li>
<li>Connaissez les limites des tableurs en ligne : ils plafonnent le nombre de cellules par fichier, donc un export large manque de place bien avant ce que son nombre de lignes laisse penser.</li>
<li>Résumez au lieu de lire : si votre objectif est d’obtenir des totaux et des tendances plutôt que des lignes individuelles, déposez le fichier dans l’<a href="${p}workspace/">espace de travail</a> et lisez le profil calculé.</li>
</ul>
<p>Si vous recevez régulièrement des exports de plusieurs millions de lignes, les lire ligne par ligne est rarement l’objectif. L’<a href="${p}workspace/">espace de travail</a> transforme le même fichier en graphiques et en synthèse imprimable.</p>
`,
  faqs: [
    ['Cette visionneuse CSV est-elle vraiment privée ?', 'Oui. Le fichier est lu par votre navigateur et n’est jamais envoyé ; la page ne fait aucune requête réseau contenant vos données. Vous pouvez le vérifier dans l’onglet Réseau de votre navigateur ou en lisant le code open source.'],
    ['Quelle taille de CSV puis-je ouvrir en ligne ?', 'Jusqu’à 50 Mo dans cette visionneuse, soit généralement plusieurs centaines de milliers de lignes. Pour des fichiers plus gros, la visionneuse de gros CSV lit par morceaux, sans limite de taille.'],
    ['Puis-je ouvrir un CSV sans tableur ?', 'Oui. Déposez-le ici et il s’affiche sous forme de tableau triable et consultable. Rien à installer, et vos valeurs ne sont jamais reformatées.'],
    ['Puis-je ouvrir un CSV sur un ordinateur professionnel sans installer de logiciel ?', 'Oui. La visionneuse fonctionne dans tout navigateur récent : sur des postes verrouillés, des Chromebooks ou des ordinateurs sans suite bureautique.'],
    ['Comment vérifier un CSV avant de l’importer ?', 'Regardez la ligne d’informations (lignes, colonnes, séparateur), triez les colonnes clés pour repérer les vides et les valeurs bizarres, et cherchez les entrées de test. Ouvrez-le ensuite dans l’espace de travail pour un profil complet des colonnes.'],
    ['Pourquoi mon CSV s’ouvre-t-il en une seule colonne ?', 'Le programme attendait des virgules alors que le fichier utilise des points-virgules ou des tabulations. Cette visionneuse détecte le séparateur automatiquement, donc les colonnes s’alignent.'],
    ['Comment connaître le nombre exact de lignes d’un CSV ?', 'Déposez le fichier : la ligne d’informations indique le nombre de lignes de données (sans l’en-tête), en tenant compte des retours à la ligne dans les champs entre guillemets.'],
    ['Pourquoi des caractères bizarres apparaissent-ils au début du fichier ou dans les mots accentués ?', 'C’est un problème d’encodage — en général un fichier UTF-8 lu avec le mauvais jeu de caractères, ou une marque d’ordre des octets affichée comme du texte. Cette visionneuse lit l’UTF-8 et supprime la marque.'],
    ['Puis-je consulter un CSV sur mon téléphone ?', 'Oui. Sur petit écran, le tableau défile horizontalement dans son propre cadre : vous pouvez ouvrir, trier et chercher dans un CSV depuis le navigateur de votre téléphone.'],
  ],
});
