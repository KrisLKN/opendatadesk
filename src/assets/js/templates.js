(function () {
  const TPL = [
    { id: 'budget', name: 'Budget mensuel', desc: 'Revenus et dépenses par catégorie, avec prévu, réel et écart.', rows: [
      ['Catégorie', 'Type', 'Prévu', 'Réel', 'Écart'],
      ['Salaire', 'Revenu', 3200, 3200, '=D2-C2'], ['Activité annexe', 'Revenu', 400, 520, '=D3-C3'], ['Loyer', 'Dépense', 1100, 1100, '=C4-D4'], ['Courses', 'Dépense', 450, 486, '=C5-D5'],
      ['Transport', 'Dépense', 160, 138, '=C6-D6'], ['Énergie', 'Dépense', 180, 171, '=C7-D7'], ['Épargne', 'Dépense', 600, 600, '=C8-D8'],
      ['', '', '', '', ''], ['Total revenus', '', '=SUMIF(B2:B8,"Revenu",C2:C8)', '=SUMIF(B2:B8,"Revenu",D2:D8)', '=D10-C10'],
      ['Total dépenses', '', '=SUMIF(B2:B8,"Dépense",C2:C8)', '=SUMIF(B2:B8,"Dépense",D2:D8)', '=C11-D11'], ['Reste', '', '=C10-C11', '=D10-D11', '=D12-C12']] },
    { id: 'factures', name: 'Suivi des factures', desc: 'Qui doit quoi, échéances et jours de retard calculés automatiquement.', rows: [
      ['Facture', 'Client', 'Émise le', 'Échéance', 'Montant', 'Payé', 'Statut', 'Jours de retard'],
      ['F-001', 'Client A', '2026-11-02', '2026-12-02', 1200, 1200, '=IF(F2>=E2,"Payée",IF(TODAY()>DATEVALUE(D2),"En retard","En cours"))', '=IF(G2="En retard",TODAY()-DATEVALUE(D2),0)'],
      ['F-002', 'Client B', '2026-11-10', '2026-12-10', 860, 0, '=IF(F3>=E3,"Payée",IF(TODAY()>DATEVALUE(D3),"En retard","En cours"))', '=IF(G3="En retard",TODAY()-DATEVALUE(D3),0)'],
      ['F-003', 'Client C', '2026-10-15', '2026-11-14', 2400, 1000, '=IF(F4>=E4,"Payée",IF(TODAY()>DATEVALUE(D4),"En retard","En cours"))', '=IF(G4="En retard",TODAY()-DATEVALUE(D4),0)'],
      ['', '', '', 'Reste dû', '=SUM(E2:E4)-SUM(F2:F4)', '', '', '']] },
    { id: 'ventes', name: 'Journal des ventes', desc: 'Commandes avec quantité × prix, et chiffre d’affaires par produit avec SOMME.SI.ENS.', rows: [
      ['Date', 'Produit', 'Quantité', 'Prix unitaire', 'Chiffre d’affaires', '', 'Produit', 'CA total'],
      ['2026-11-01', 'Tente', 2, 189, '=C2*D2', '', 'Tente', '=SUMIFS(E:E,B:B,G2)'], ['2026-11-01', 'Sac à dos', 3, 79, '=C3*D3', '', 'Sac à dos', '=SUMIFS(E:E,B:B,G3)'],
      ['2026-11-02', 'Tente', 1, 189, '=C4*D4', '', 'Lampe', '=SUMIFS(E:E,B:B,G4)'], ['2026-11-03', 'Lampe', 5, 24, '=C5*D5', '', 'Tous', '=SUM(E2:E6)'], ['2026-11-03', 'Sac à dos', 1, 79, '=C6*D6', '', '', '']] },
    { id: 'notes-de-frais', name: 'Note de frais', desc: 'Justificatifs par date et catégorie, avec colonne de TVA et totaux.', rows: [
      ['Date', 'Description', 'Catégorie', 'Montant HT', 'TVA %', 'TVA', 'Total TTC'],
      ['2026-11-04', 'Train chez le client', 'Déplacement', 64, 0, '=D2*E2/100', '=D2+F2'], ['2026-11-05', 'Déjeuner d’affaires', 'Repas', 38.5, 10, '=D3*E3/100', '=D3+F3'], ['2026-11-07', 'Papier imprimante', 'Bureau', 12.9, 20, '=D4*E4/100', '=D4+F4'],
      ['', '', 'Total', '=SUM(D2:D4)', '', '=SUM(F2:F4)', '=SUM(G2:G4)']] },
    { id: 'inventaire', name: 'Inventaire', desc: 'Stock disponible, seuil de réapprovisionnement et indicateur de commande.', rows: [
      ['Réf.', 'Article', 'En stock', 'Seuil', 'Coût unitaire', 'Valeur du stock', 'À commander ?'],
      ['00121', 'Tente 2 places', 14, 5, 92, '=C2*E2', '=IF(C2<=D2,"Oui","Non")'], ['00122', 'Sac de couchage', 4, 6, 41, '=C3*E3', '=IF(C3<=D3,"Oui","Non")'], ['00123', 'Lampe frontale', 37, 10, 9.5, '=C4*E4', '=IF(C4<=D4,"Oui","Non")'],
      ['', '', '', '', 'Total', '=SUM(F2:F4)', '=COUNTIF(G2:G4,"Oui")&" à commander"']] },
    { id: 'projet', name: 'Suivi de projet', desc: 'Tâches, responsables, dates et pourcentage d’avancement, avec la progression globale.', rows: [
      ['Tâche', 'Responsable', 'Début', 'Échéance', 'Statut', '% fait'],
      ['Collecter les données', 'Ana', '2026-11-01', '2026-11-08', 'Terminé', 1], ['Nettoyer le fichier', 'Ben', '2026-11-08', '2026-11-12', 'En cours', 0.5], ['Rédiger le rapport', 'Ana', '2026-11-12', '2026-11-20', 'Pas commencé', 0],
      ['', '', '', '', 'Global', '=AVERAGE(F2:F4)']] },
  ];

  // [titre, explication, langage 1, formule 1, langage 2, formule 2] — formules Excel avec noms anglais
  // (Excel en français : SOMME.SI, NB.SI, RECHERCHEX, SUPPRESPACE…). La fonction française est donnée dans l’explication.
  const FX = [
    ['Additionner les valeurs qui remplissent une condition', 'Total de la colonne C quand la colonne B vaut « Revenu ». En français : SOMME.SI.', 'Excel', '=SUMIF(B2:B100,"Revenu",C2:C100)', 'SQL', "SELECT SUM(montant) FROM t WHERE type = 'Revenu';"],
    ['Additionner avec plusieurs conditions (somme si)', 'Chiffre d’affaires d’un produit dans une région. En français : SOMME.SI.ENS.', 'Excel', '=SUMIFS(E2:E100,B2:B100,"Tente",C2:C100,"Nord")', 'Python', "df.loc[(df.produit=='Tente')&(df.region=='Nord'),'ca'].sum()"],
    ['Compter les lignes qui remplissent une condition', 'Combien de factures sont « En retard ». En français : NB.SI.', 'Excel', '=COUNTIF(G2:G100,"En retard")', 'SQL', "SELECT COUNT(*) FROM factures WHERE statut = 'En retard';"],
    ['Moyenne des valeurs qui remplissent une condition', 'Panier moyen d’un canal. En français : MOYENNE.SI.', 'Excel', '=AVERAGEIF(B2:B100,"Web",E2:E100)', 'Python', "df[df.canal=='Web'].valeur.mean()"],
    ['Rechercher une valeur dans un autre tableau', 'Trouver le prix du produit en A2 dans une liste de prix Prix!A:B. En français : RECHERCHEX ou RECHERCHEV.', 'Excel', '=XLOOKUP(A2,Prix!A:A,Prix!B:B,"Introuvable")', 'Excel (ancien)', '=IFERROR(VLOOKUP(A2,Prix!A:B,2,FALSE),"Introuvable")'],
    ['Recherche avec deux conditions', 'Prix d’un produit pour une taille donnée. En français : RECHERCHEX.', 'Excel', '=XLOOKUP(1,(Prix!A:A=A2)*(Prix!B:B=B2),Prix!C:C)', 'Python', "df.merge(prix, on=['produit','taille'], how='left')"],
    ['Supprimer les espaces en trop', 'Nettoyer les espaces en début, en fin et doublés. En français : SUPPRESPACE.', 'Excel', '=TRIM(A2)', 'Python', 'df["nom"] = df["nom"].str.strip().str.replace(r"\\s+", " ", regex=True)'],
    ['Supprimer les doublons', 'Ne garder que les lignes uniques d’une plage. En français : UNIQUE.', 'Excel 365', '=UNIQUE(A2:D100)', 'SQL', 'SELECT DISTINCT * FROM t;'],
    ['Garder les zéros en tête', 'Afficher un nombre comme un code à 5 chiffres (codes postaux). En français : TEXTE.', 'Excel', '=TEXT(A2,"00000")', 'Python', 'pd.read_csv("fichier.csv", dtype={"code_postal": str})'],
    ['Extraire le mois d’une date', 'Transformer 2026-11-04 en « 2026-11 » pour des totaux mensuels. En français : TEXTE(A2;"aaaa-mm").', 'Excel', '=TEXT(A2,"yyyy-mm")', 'SQL', "SELECT strftime('%Y-%m', date) AS mois FROM t;"],
    ['Nombre de jours entre deux dates', 'Depuis combien de jours une facture est en retard. En français : AUJOURDHUI, DATEDIF.', 'Excel', '=TODAY()-D2', 'Excel', '=DATEDIF(C2,D2,"d")'],
    ['Jours ouvrés entre deux dates', 'Ne compter que du lundi au vendredi. En français : NB.JOURS.OUVRES.', 'Excel', '=NETWORKDAYS(C2,D2)', 'Python', 'np.busday_count(debut, fin)'],
    ['Assembler le texte de plusieurs cellules', 'Réunir prénom et nom avec un espace. En français : JOINDRE.TEXTE.', 'Excel', '=TEXTJOIN(" ",TRUE,A2,B2)', 'Excel', '=A2&" "&B2'],
    ['Découper un texte en colonnes', 'Couper « Lyon, France » à la virgule. En français : FRACTIONNER.TEXTE.', 'Excel 365', '=TEXTSPLIT(A2,", ")', 'Python', 'df[["ville","pays"]] = df.lieu.str.split(", ", expand=True)'],
    ['Variation en pourcentage', 'Évolution du mois dernier (B) à ce mois-ci (C).', 'Excel', '=(C2-B2)/B2', 'Python', 'df["variation"] = df.ce_mois / df.mois_dernier - 1'],
    ['Cumul (total courant)', 'Somme cumulée le long d’une colonne. En français : SOMME.', 'Excel', '=SUM($B$2:B2)', 'SQL', 'SELECT date, SUM(montant) OVER (ORDER BY date) FROM t;'],
    ['Classer des valeurs', 'Classer les ventes de la plus haute à la plus basse. En français : RANG.', 'Excel', '=RANK.EQ(B2,$B$2:$B$100,0)', 'SQL', 'SELECT nom, RANK() OVER (ORDER BY ventes DESC) FROM t;'],
    ['Les 5 premières lignes selon une valeur', 'Renvoyer les cinq plus grosses commandes. En français : PRENDRE, TRIER.', 'Excel 365', '=TAKE(SORT(A2:C100,3,-1),5)', 'Python', 'df.nlargest(5, "montant")'],
    ['Filtrer les lignes selon une condition', 'Toutes les lignes dont le montant dépasse 1 000. En français : FILTRE.', 'Excel 365', '=FILTER(A2:D100,D2:D100>1000)', 'SQL', 'SELECT * FROM t WHERE montant > 1000;'],
    ['Remplacer une erreur par du vide', 'Ne rien afficher au lieu de #DIV/0! ou #N/A. En français : SIERREUR.', 'Excel', '=IFERROR(A2/B2,"")', 'Python', 'df.fillna("")'],
    ['Choisir une valeur selon plusieurs conditions', 'Transformer une note en A, B ou C. En français : SI.CONDITIONS.', 'Excel', '=IFS(B2>=90,"A",B2>=75,"B",TRUE,"C")', 'Python', 'pd.cut(df.note, [0,75,90,101], labels=["C","B","A"], right=False)'],
    ['Compter les valeurs uniques', 'Combien de clients différents il y a. En français : NBVAL, UNIQUE.', 'Excel 365', '=COUNTA(UNIQUE(B2:B100))', 'SQL', 'SELECT COUNT(DISTINCT client) FROM t;'],
    ['Regrouper et totaliser (tableau croisé)', 'Chiffre d’affaires par catégorie. En français : GROUPER.PAR.', 'Excel 365', '=GROUPBY(B2:B100,E2:E100,SUM)', 'SQL', 'SELECT categorie, SUM(ca) FROM t GROUP BY categorie;'],
    ['Convertir un texte en nombre', 'Transformer « 1 250,00 » stocké comme texte en nombre. En français : CNUM, SUBSTITUE.', 'Excel', '=VALUE(SUBSTITUTE(A2," ",""))', 'Python', 'pd.to_numeric(df.montant.str.replace(" ", "").str.replace(",", "."))'],
    ['Extraire le domaine d’une adresse e-mail', 'Obtenir « example.com » à partir de « ana@example.com ». En français : TEXTE.APRES.', 'Excel 365', '=TEXTAFTER(A2,"@")', 'Excel', '=MID(A2,FIND("@",A2)+1,100)'],
  ];

  const grid = document.querySelector('[data-tpls]');
  grid.innerHTML = TPL.map((t, i) => `<div class="tpl"><h3>${t.name}</h3><p>${t.desc}</p><div class="btns"><button class="btn-dark" data-x="${i}">Télécharger le .xlsx</button><button class="btn-line" data-c="${i}">CSV</button></div></div>`).join('');
  function sheet(rows) {
    const ws = XLSX.utils.aoa_to_sheet(rows.map((r) => r.map((v) => typeof v === 'string' && v.startsWith('=') ? '' : v)));
    rows.forEach((r, ri) => r.forEach((v, ci) => { if (typeof v === 'string' && v.startsWith('=')) ws[XLSX.utils.encode_cell({ r: ri, c: ci })] = { t: 'n', f: v.slice(1) }; }));
    ws['!cols'] = rows[0].map(() => ({ wch: 16 }));
    return ws;
  }
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const t = TPL[+(b.dataset.x ?? b.dataset.c)];
    if (b.dataset.x != null) { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, sheet(t.rows), t.name.slice(0, 31)); ODD.download(t.id + '-modele.xlsx', new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })])); }
    else ODD.download(t.id + '-modele.csv', ODD.toCSV(t.rows));
  });

  const fxHost = document.querySelector('[data-fx]'), q = document.querySelector('[data-fx-q]');
  function drawFx() {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    const list = FX.filter((f) => words.every((w) => f.join(' ').toLowerCase().includes(w)));
    fxHost.innerHTML = list.length ? list.map((f) => `<div class="fx"><h3>${ODD.esc(f[0])}</h3><p>${ODD.esc(f[1])}</p>
      <pre><span class="lang">${f[2]}</span>\n${ODD.esc(f[3])}</pre><pre><span class="lang">${f[4]}</span>\n${ODD.esc(f[5])}</pre>
      <button class="btn-line" style="margin-top:8px;font-size:13px" data-copy="${ODD.esc(f[3])}">Copier la formule</button></div>`).join('') : '<p class="hint">Aucune formule ne correspond — essayez d’autres mots ou proposez-en une sur GitHub.</p>';
  }
  fxHost.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (!b) return; navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy).then(() => { b.textContent = 'Copiée ✓'; setTimeout(() => (b.textContent = 'Copier la formule'), 1500); }); });
  q.addEventListener('input', drawFx);
  drawFx();
})();
