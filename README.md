# OpenDataDesk

Analyse de données gratuite et open source, directement dans votre navigateur.
Aucun compte, aucun paiement, aucun envoi de fichier : tous les calculs se font sur votre appareil.

**Site en ligne : https://krislkn.github.io/opendatadesk/**

## Outils

- Espace d’analyse : profil de chaque colonne, graphiques, rapport imprimable
- Visionneuse CSV, visionneuse Excel, visionneuse de gros CSV
- Convertisseur Excel ↔ CSV
- Nettoyeur CSV (doublons, espaces, dates, nombres, découpage, fusion)
- PDF vers Excel
- Modèles de tableur et bibliothèque de formules

## Lancer en local

```bash
npm install
npm run build
```

Le site statique est produit dans `dist/`. Ouvrez-le avec n’importe quel serveur de fichiers statiques.

## Publication

Chaque envoi sur la branche `main` reconstruit le site et le publie sur GitHub Pages (voir `.github/workflows/deploy.yml`).

## Licence

MIT
