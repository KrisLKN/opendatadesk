import { SITE } from '../layout.mjs';

export default {
  path: 'workspace',
  section: 'workspace',
  title: `Espace de travail — analyser un fichier CSV ou Excel dans votre navigateur | ${SITE}`,
  description: 'Déposez un fichier CSV ou Excel et obtenez le profil complet des colonnes, des graphiques et un rapport imprimable. Gratuit, open source, rien n’est envoyé.',
  scripts: ['assets/vendor/xlsx.full.min.js', 'assets/js/workspace.js'],
  body: () => `
<section class="tool-hero ws-hero">
  <div class="th-head">
    <p class="eyebrow">Espace de travail</p>
    <h1>Analyser un fichier</h1>
    <p class="lead">Déposez un fichier CSV, TSV, Excel ou JSON. Votre navigateur profile chaque colonne, trace des graphiques et rédige un rapport à imprimer ou à enregistrer en PDF.</p>
  </div>
  <div class="th-tool">
    <label class="dropzone" data-drop="drop"><input type="file" accept=".csv,.tsv,.txt,.json,.xlsx,.xls,.xlsm,.xlsb,.ods" hidden>
      <span class="dz-main"><span class="dz-link">Cliquez pour choisir</span> ou glissez-déposez</span>
      <span class="dz-sub">CSV, TSV, Excel ou JSON</span><span class="dz-max">Il reste sur votre appareil</span></label>
    <div class="connect" id="connect"><h2>Charger depuis un lien ou une source connectée</h2>
      <p>Collez le lien d’un fichier CSV ou JSON, ou d’une feuille Google Sheets (partagée avec « Tous les utilisateurs disposant du lien » ou publiée sur le web). Le navigateur la récupère directement — sans serveur intermédiaire.</p>
      <div class="row"><input type="url" placeholder="https://docs.google.com/spreadsheets/d/… ou https://…/donnees.csv" data-url aria-label="Lien vers les données"><button class="btn-dark" data-load-url>Charger</button></div>
      <ul><li>Postgres ou MySQL : exécutez votre requête et exportez le résultat en CSV (par ex. <code>\\copy (SELECT …) TO 'out.csv' CSV HEADER</code>), puis déposez-le ci-dessus.</li>
      <li>Google Analytics : dans un rapport, choisissez Partager → Télécharger le fichier → CSV, puis déposez-le ci-dessus.</li>
      <li>Certains sites empêchent d’autres pages de lire leurs fichiers (CORS). Si un lien échoue, téléchargez le fichier et déposez-le.</li></ul>
      <p class="err" data-url-err hidden></p></div>
    <p class="ws-setup" data-setup></p>
    <p class="samples">Ou essayez un exemple : <a href="?sample=traffic">Trafic web</a> <a href="?sample=shop">Ventes boutique</a> <a href="?sample=saas">Abonnements</a> <a href="?sample=survey">Réponses d’enquête</a> <a href="?sample=ads">Campagnes pub</a> <a href="?sample=sessions">Sessions du site</a></p>
  </div>
</section>
<section class="ws-out" data-ws hidden></section>
`,
};
