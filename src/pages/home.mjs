import { SITE, REPO, TOOLS, toolHref, ctaBand } from '../layout.mjs';
import { faqBlock } from './shared.mjs';

const weeks = [2190, 2230, 2390, 2450, 2590, 2530, 2580, 2810, 3070, 3110, 3132, 3120, 2865];
const labels = ['02/04', '16/04', '30/04', '14/05', '28/05', '11/06', '25/06'];
const fr = (n) => n.toLocaleString('fr-FR');

function chart() {
  // viewBox 0..700 x 0..270 ; zone de tracé x 50..670, y 15..250 pour 2000..3250
  const x0 = 50, x1 = 670, yTop = 15, yBot = 250, vMin = 2000, vMax = 3250;
  const X = (i) => x0 + (i * (x1 - x0)) / (weeks.length - 1);
  const Y = (v) => yBot - ((v - vMin) / (vMax - vMin)) * (yBot - yTop);
  const pts = weeks.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const grid = [2000, 2250, 2500, 2750, 3000, 3250].map((v) => `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="#eceef1"/><text x="${x0 - 10}" y="${Y(v) + 4}" text-anchor="end">${fr(v)}</text>`).join('');
  const xl = labels.map((l, i) => `<text x="${X(i * 2)}" y="${yBot + 20}" text-anchor="middle">${l}</text>`).join('');
  const best = 10;
  return `<svg class="report-chart" viewBox="0 0 700 275" role="img" aria-label="Courbe des visites hebdomadaires, d’environ 2 190 à un pic de 3 132">
  <g class="axis">${grid}${xl}</g>
  <polygon points="${X(0)},${yBot} ${pts} ${X(weeks.length - 1)},${yBot}" fill="#2563eb" fill-opacity="0.1"/>
  <polyline points="${pts}" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="${X(best)}" cy="${Y(weeks[best])}" r="4.5" fill="#fff" stroke="#2563eb" stroke-width="2"/>
  <text class="lbl" x="${X(best)}" y="${Y(weeks[best]) - 14}" text-anchor="middle">Meilleure semaine : ${fr(3132)} visites</text>
  <text class="lbl" x="${X(weeks.length - 1) + 10}" y="${Y(2865) + 4}">${fr(2865)}</text>
</svg>`;
}

const rows = [
  ['Semaine du 21/05', '2 813', '59,6k', '+9,1 %'], ['Semaine du 28/05', '3 071', '66,4k', '+9,2 %'], ['Semaine du 04/06', '3 114', '69,2k', '+1,4 %'],
  ['Semaine du 11/06', '3 132', '66,3k', '+0,6 %'], ['Semaine du 18/06', '3 122', '67,2k', '-0,3 %'], ['Semaine du 25/06', '2 865', '62k', '-8,2 %'],
];

const faqs = [
  ['Existe-t-il un outil gratuit pour analyser des données ?', `Oui, ${SITE} en est un. Déposez un fichier CSV, TSV, Excel ou JSON : chaque colonne est profilée, les totaux, moyennes, écarts et tendances sont calculés, et un graphique est tracé. Tout se passe dans votre navigateur, c’est donc gratuit pour toujours, sans inscription ni limite.`],
  ['Un navigateur peut-il faire de l’analyse statistique ?', `Oui, pour les statistiques courantes dont la plupart des rapports ont besoin. L’espace de travail calcule l’effectif, la somme, la moyenne, la médiane, le minimum, le maximum, l’écart-type et la corrélation de chaque colonne numérique, et montre comment chaque chiffre a été obtenu pour que vous puissiez le vérifier.`],
  ['Peut-on analyser des données gratuitement sans IA ?', `Oui. ${SITE} n’appelle aucun service d’IA : chaque nombre est un simple calcul fait par votre propre navigateur. C’est pour cela que l’outil peut rester entièrement gratuit et open source, sans compte, sans carte bancaire et sans plafond d’utilisation.`],
  ['Qu’est-ce que l’analyse de données dans le navigateur ?', `Le fichier est ouvert et calculé sur votre ordinateur au lieu d’être envoyé à un serveur. La page se charge une fois, puis vos données ne quittent plus l’onglet — vous pouvez même vous déconnecter d’internet et continuer à travailler.`],
  [`Comment ${SITE} analyse-t-il mes données ?`, `Il lit le fichier, détecte le type de chaque colonne (nombre, date ou texte) et calcule son profil : statistiques pour les nombres, plages pour les dates et valeurs les plus fréquentes pour le texte. Il choisit ensuite un graphique et assemble le tout en un rapport imprimable.`],
  [`Quels formats de fichier ${SITE} accepte-t-il ?`, `CSV, TSV, Excel (.xlsx, .xls, .xlsm, .xlsb, .ods) et les tableaux JSON d’objets. La structure est détectée automatiquement. La seule limite est la mémoire de votre ordinateur ; la visionneuse de gros CSV lit les fichiers de toute taille par morceaux.`],
  [`Faut-il savoir coder pour utiliser ${SITE} ?`, `Non. Vous déposez un fichier et lisez les résultats. Si vous êtes curieux, tout le projet est open source : vous pouvez lire exactement comment chaque nombre est calculé — sans jamais avoir à écrire une ligne de code.`],
  [`En quoi ${SITE} diffère-t-il d’un tableur ?`, `De deux façons. D’abord, il ne réécrit jamais vos données : zéros en tête, identifiants longs et dates restent exactement comme dans le fichier. Ensuite, le résultat est un résumé et un graphique prêts à l’emploi, et non une grille vide où construire des formules.`],
  [`Mes données sont-elles en sécurité avec ${SITE} ?`, `Votre fichier est lu par votre navigateur et n’est jamais envoyé — il n’existe aucun serveur pour le recevoir. Rien n’est conservé après la fermeture de l’onglet, il n’y a ni compte ni pistage. Le code étant public, chacun peut le vérifier.`],
  ['Que fait concrètement un outil d’analyse de données ?', `Ce que vous demanderiez d’abord à un analyste : lire un jeu de données, calculer les bons résumés, tracer les résultats et signaler ce qui ressort. ${SITE} se charge de ce premier passage pour que vous consacriez votre temps aux questions importantes.`],
  ['Peut-il analyser les données de mon tableur ?', `Oui. Déposez directement le fichier .xlsx, choisissez la feuille, et l’espace de travail calcule statistiques, valeurs principales et tendances pour chaque colonne, puis vous laisse imprimer le résultat sous forme de rapport propre.`],
  [`${SITE} trouve-t-il les corrélations et les valeurs aberrantes ?`, `Oui. Pour les colonnes numériques, il indique les corrélations deux à deux et signale les valeurs très éloignées de la plage habituelle, avec des formules standard lisibles dans le code source. Considérez-les comme des pistes à examiner plutôt que comme des conclusions.`],
  ['Un outil peut-il expliquer ce que signifient les chiffres ?', `En partie. L’espace de travail rédige de courtes notes en langage clair, par exemple quelle colonne varie le plus ou comment une série a évolué du début à la fin. Décider ce que cela implique pour votre activité reste votre rôle.`],
  ['Analyser ou analyse de données — le même outil ?', `Le même outil. Quel que soit le terme employé, la démarche est identique : déposer un fichier structuré, lire le résumé calculé et le partager sous forme de rapport — gratuit, privé et open source.`],
];

export default {
  path: '',
  section: 'home',
  title: `${SITE} — Analyse de données gratuite et open source dans votre navigateur`,
  description: 'Analysez vos fichiers CSV et Excel dans votre navigateur. Gratuit, open source, sans inscription, rien n’est envoyé.',
  scripts: ['assets/js/home.js'],
  body: (p) => `
<section class="hero">
  <div class="container hero-inner">
    <h1>Analysez vos données dans le navigateur.<br>Gratuit. Instantané. Ouvert.</h1>
    <p class="lead">Déposez un fichier CSV ou Excel et obtenez un résumé complet en quelques secondes — sans inscription, gratuit pour toujours et open source. Votre navigateur calcule lui-même chaque nombre : rien n’est deviné ni envoyé, et les résultats deviennent un rapport propre à imprimer.</p>
    <label class="dropzone" data-home-drop>
      <input type="file" accept=".csv,.tsv,.txt,.json,.xlsx,.xls,.xlsm,.xlsb,.ods" hidden>
      <span class="dz-main"><span class="dz-link">Cliquez pour choisir</span> ou glissez-déposez</span>
      <span class="dz-sub">Déposez votre fichier CSV, Excel ou JSON</span>
      <span class="dz-max">Il reste sur votre appareil</span>
    </label>
    <p class="samples">Essayer un exemple : <a href="${p}workspace/?sample=traffic">Trafic web</a> <a href="${p}workspace/?sample=shop">Ventes boutique</a> <a href="${p}workspace/?sample=saas">Abonnements</a> <a href="${p}workspace/?sample=survey">Réponses d’enquête</a> <a href="${p}workspace/?sample=ads">Campagnes pub</a> <a href="${p}workspace/?sample=sessions">Sessions du site</a></p>
    <p class="trust">Gratuit pour toujours · Sans inscription · Rien ne quitte votre appareil · Open source</p>
  </div>
</section>

<section class="sec" id="steps">
  <div class="container">
    <h2 class="h2c">Analysez vos données en ligne en trois étapes</h2>
    <div class="steps">
      <div class="step"><div class="num">1</div><h3>Déposez votre fichier CSV ou Excel</h3><p>CSV, Excel, JSON ou TSV. Les colonnes et leurs types sont reconnus immédiatement — sans réglage, sans correspondance, sans compte.</p></div>
      <div class="step"><div class="num">2</div><h3>Lisez le résumé calculé</h3><p>Votre navigateur profile chaque colonne — totaux, moyennes, écarts, tendances et corrélations. Chaque chiffre, graphique et note forme un bloc, avec la méthode affichée à côté.</p></div>
      <div class="step"><div class="num">3</div><h3>Imprimez ou enregistrez le rapport</h3><p>Un clic met les blocs en page dans un document soigné, à imprimer ou à enregistrer en PDF. C’est le résultat que vous remettez.</p></div>
    </div>
  </div>
</section>

<section class="sec" id="report">
  <div class="container">
    <h2 class="h2c">Voici ce que deviennent vos données analysées</h2>
    <p class="sub">Un rapport d’exemple construit à partir de données fictives par le même code que vous utilisez — chaque nombre calculé, chaque graphique tiré des données. Les graphiques viennent du même <a href="${p}workspace/">générateur de graphiques intégré</a> qui choisit un type adapté à chaque colonne.</p>
    <article class="report">
      <header class="r-head">
        <div class="r-meta"><span class="r-kind"><svg width="14" height="12" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="9" width="3.2" height="6" fill="#5b6470"/><rect x="7.4" y="5" width="3.2" height="10" fill="#5b6470"/><rect x="13.8" y="1" width="3.2" height="14" fill="#5b6470"/></svg> Rapport d’analyse</span><span>1er juillet 2026</span></div>
        <h3 class="r-title">Performance du trafic web — bilan du 2e trimestre</h3>
        <p class="r-for"><span>Préparé pour</span> Boutique Plein Air (exemple) <span class="gap">Source</span> trafic-web-90-derniers-jours.csv · 90 lignes</p>
      </header>
      <div class="r-body">
        <div class="kpis">
          <div class="kpi"><span class="k-l">Visites (30 j)</span><span class="k-v">13 344</span><span class="k-d up">↑ +14,3 %</span></div>
          <div class="kpi"><span class="k-l">Pages vues (30 j)</span><span class="k-v">289k</span><span class="k-d up">↑ +13,5 %</span></div>
          <div class="kpi"><span class="k-l">Taux d’inscription</span><span class="k-v">4,61 %</span><span class="k-d up">↑ +0,03 pt</span></div>
          <div class="kpi"><span class="k-l">Pages / visite</span><span class="k-v">8,4</span><span class="k-d down">↓ -0,6</span></div>
        </div>
        <h4 class="r-h">Visites par semaine</h4>
        <p class="r-sub">Croissance régulière sur le trimestre, avec la meilleure semaine en fin de période</p>
        ${chart()}
        <blockquote class="finding"><span>Constat clé</span>Les visites ont progressé de 14,3 % sur les 30 derniers jours tandis que les pages par visite ont reculé à 8,4. Plus de pages vues avec un taux d’inscription stable : la croissance vient de nouveaux visiteurs — pas seulement de visiteurs existants qui naviguent davantage.</blockquote>
        <h4 class="r-h">Performance hebdomadaire récente</h4>
        <table class="r-table"><thead><tr><th>Semaine</th><th>Visites</th><th>Pages vues</th><th>Évolution</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>
      </div>
      <footer class="r-foot"><span>Tous les chiffres sont calculés à partir des données sources · Mis à jour le 1er juillet 2026 · trafic-web-90-derniers-jours.csv</span><span class="r-made"><svg width="11" height="10" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="9" width="3.2" height="6" fill="#5b6470"/><rect x="7.4" y="5" width="3.2" height="10" fill="#5b6470"/><rect x="13.8" y="1" width="3.2" height="14" fill="#5b6470"/></svg> Réalisé avec ${SITE}</span></footer>
    </article>
    <p class="center-link"><a href="${p}workspace/?sample=traffic">Construire ce rapport à partir des données d’exemple →</a></p>
  </div>
</section>

<section class="sec">
  <div class="container">
    <h2 class="h2c">Un analyseur de données que vous pouvez vérifier</h2>
    <div class="features">
      <div class="feature"><h3>Chaque nombre expliqué</h3><p>Les analyses sont de simples calculs sur vos données — chaque chiffre indique la formule et la colonne qui l’ont produit.</p></div>
      <div class="feature"><h3>Un rapport, pas une grille</h3><p>Le résultat est un rapport soigné et imprimable — pas un tableur vide qu’il reste à construire.</p></div>
      <div class="feature"><h3>Un code ouvert et lisible</h3><p>Tout le projet est public sous licence MIT : chacun peut l’auditer, le dupliquer ou l’héberger lui-même.</p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="container">
    <h2 class="h2c">Un seul bureau pour tous vos rapports</h2>
    <div class="uses">
      <a class="use" href="${p}workspace/?sample=traffic"><h3>Rapports SEO</h3><p>Exports de trafic résumés en un instant</p></a>
      <a class="use" href="${p}workspace/?sample=shop"><h3>Rapports clients</h3><p>Des chiffres mensuels que vos clients liront</p></a>
      <a class="use" href="${p}workspace/?sample=saas"><h3>Tableaux de bord</h3><p>Des rapports façon tableau de bord depuis n’importe quel tableau</p></a>
      <a class="use" href="${p}workspace/?sample=survey"><h3>Analyse d’enquêtes</h3><p>Des réponses brutes à la synthèse</p></a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="container">
    <h2 class="h2c">Outils de données gratuits — sans envoi, sans inscription</h2>
    <p class="sub">Chacun fonctionne entièrement dans votre navigateur : votre fichier ne quitte jamais votre appareil — retrouvez-les tous sur la page des <a href="${p}tools/">outils de données gratuits</a>.</p>
    <div class="toollist">
      ${[0, 2, 5, 6, 9, 1, 3, 4, 8, 7].map((i) => TOOLS[i]).filter(Boolean).map((t) => `<a class="tl-row" href="${toolHref(t, p)}"><span class="tl-name">${t.short}</span><span class="tl-desc">${t.list}</span></a>`).join('')}
    </div>
  </div>
</section>

<section class="sec sec-article" id="how">
  <div class="article">
    <h2>Comment analyser des données dans votre navigateur</h2>
    <p>Pour analyser un tableau sans le confier à personne, vous ouvrez le fichier dans une page qui fait les calculs localement, vous lisez le profil construit pour chaque colonne et vous vérifiez les chiffres avant de les partager. C’est la vérification qui distingue une vraie analyse d’un simple coup d’œil sur un tableur : un résumé calculé sur toutes les lignes ne peut pas oublier celles que vous n’avez pas fait défiler, et une formule affichée à côté de son résultat se contrôle en quelques secondes.</p>
    <p>Voici la démarche complète telle qu’elle se déroule dans ${SITE} :</p>
    <ul>
      <li><strong>Chargez vos données.</strong> Déposez un fichier CSV, Excel, JSON ou TSV dans l’<a href="${p}workspace/">espace de travail</a> — la lecture se fait dans votre navigateur — ou partez d’un des jeux de données d’exemple pour voir comment cela fonctionne.</li>
      <li><strong>Lisez le profil.</strong> « Quelle colonne varie le plus ? » « Où sont les trous ? » Chaque colonne reçoit un type, un nombre de cellules vides, des statistiques et ses valeurs les plus fréquentes, calculés sur tout le fichier.</li>
      <li><strong>Vérifiez les chiffres.</strong> Chaque indicateur, graphique et note précise comment il a été calculé — ouvrez la méthode sous un bloc pour voir la formule et la colonne utilisée. Si un chiffre semble faux, vous pouvez le vérifier au lieu de faire confiance à une boîte noire.</li>
      <li><strong>Transformez-le en rapport.</strong> Un clic met les blocs vérifiés en page dans un document soigné, avec une synthèse rédigée et une mise en page prête à imprimer ou à enregistrer en PDF — le livrable, pas une grille brute.</li>
    </ul>
    <h2>Ce que l’analyse dans le navigateur vous apporte — et ce qu’elle ne remplace pas</h2>
    <p>Un bon analyseur de données supprime le travail mécanique : compter, faire des moyennes, construire le graphique, mettre en forme le document et repérer « ce qui a changé depuis la dernière fois ». Sur ces tâches, des heures deviennent des minutes, et comme ${SITE} affiche la méthode à côté de chaque résultat, le travail tient la route quand un client ou un responsable demande d’où vient un chiffre.</p>
    <p>Ce qu’il ne remplace pas, c’est le jugement. Savoir quelle question compte, si les données peuvent y répondre et quoi faire de la réponse reste votre rôle — l’outil sert à rendre chaque réponse rapide et vérifiable. C’est pourquoi le projet se concentre sur deux choses : l’analyse et le <a href="${p}#report">rapport</a>. Pour des graphiques rapides, ouvrez l’<a href="${p}workspace/">espace de travail</a> ; pour simplement lire un fichier, utilisez la <a href="${p}tools/csv-viewer/">visionneuse CSV</a>.</p>
    <blockquote class="note">Gratuit pour toujours — sans inscription, sans carte bancaire, sans limite. Ouvrez l’<a href="${p}workspace/">espace de travail</a> ou récupérez le code sur <a href="${REPO}">GitHub</a> pour l’héberger vous-même.</blockquote>
    <h2>${SITE} en bref</h2>
    <p>Tout ce qui suit est vrai pour le code du dépôt public.</p>
    <ul>
      <li>Gratuit et open source sous licence MIT, sans limite d’utilisation.</li>
      <li>Sans inscription : vous déposez un fichier et lisez les résultats.</li>
      <li>Taille de fichier : limitée seulement par la mémoire de votre ordinateur ; la visionneuse de gros CSV lit les fichiers de toute taille par morceaux.</li>
      <li>Types de fichiers : .csv, .tsv, .xlsx, .xls, .ods, .json.</li>
    </ul>
  </div>
</section>

${faqBlock(faqs, 'faq')}

${ctaBand(p, 'Analysez vos données maintenant — gratuitement', 'Déposez un fichier CSV ou Excel, ou partez d’un jeu de données d’exemple. Gratuit pour toujours et open source, sans inscription.', 'Ouvrir l’espace de travail')}
`,
};
