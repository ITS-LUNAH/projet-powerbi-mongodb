# Power BI et MongoDB : visualisation des ventes

## Présentation

Ce mini-projet présente une chaîne décisionnelle basée sur MongoDB Atlas et Power BI. Il exploite le jeu d’exemple `sample_supplies.sales` pour analyser les ventes, les produits, les magasins, les méthodes d’achat et les clients.

Le dataset est un jeu de démonstration MongoDB ; les montants sont affichés au format euro dans le rapport Power BI. Voir la [documentation du dataset MongoDB](https://www.mongodb.com/docs/manual/sample/sample-supplies/).

## Objectifs

- Lire les données de ventes stockées dans MongoDB Atlas.
- Transformer les documents MongoDB en données tabulaires adaptées à Power BI.
- Construire un modèle en étoile avec une table de ventes et des dimensions.
- Créer des indicateurs et des pages de visualisation interactives.
- Comparer les résultats Power BI aux agrégations MongoDB.

## Architecture du projet

1. **MongoDB Atlas** stocke la base `sample_supplies` et la collection `sales`.
2. **Python et PyMongo** lisent les documents et développent le tableau `items` : chaque ligne obtenue représente un article vendu.
3. **Power Query** convertit les dates et les types numériques, puis prépare la table `sales`.
4. **Power BI** utilise le modèle et les mesures DAX pour construire les visualisations.

## Modèle de données Power BI

La table `sales` contient une ligne par article vendu. Elle est reliée aux dimensions suivantes :

- `Calendrier`, reliée par la date de vente ;
- `Magasin`, reliée par la localisation du magasin ;
- `Produit`, reliée par le nom de l’article.

Les relations sont de type un à plusieurs, avec un filtrage à sens unique des dimensions vers `sales`.

## Pages du rapport

Le rapport comprend les analyses suivantes :

- Vue d’ensemble des ventes ;
- Chiffre d’affaires par magasin ;
- Chiffre d’affaires par produit, avec filtre Top N ;
- Méthodes d’achat ;
- Analyse des clients et des coupons ;
- Analyse annuelle du chiffre d’affaires.

Les mesures DAX et les transformations sont documentées dans le dossier `powerbi/`.

## Résultats de référence

Sur le dataset complet, les contrôles donnent environ :

- 5 000 ventes ;
- 27 438 lignes d’articles ;
- 110 867 unités vendues ;
- 9 894 572,27 de chiffre d’affaires, affiché au format euro dans le rapport.

Les résultats peuvent différer si un filtre est actif ou si les données sont transformées différemment.

## Arborescence

```text
powerbi/
├── mesures_dax.md
├── requetes_power_query.md
└── tables_dax.md

scripts/
├── controle_qualite.js
├── powerbi_sales.py
└── validation_ca.js
```

## Prérequis

- Power BI Desktop ;
- Python avec `pandas` et `pymongo` ;
- un compte MongoDB Atlas avec accès à `sample_supplies.sales` ;
- MongoDB Compass ou `mongosh` pour consulter les données et lancer les contrôles.

## Sécurité des connexions

Ne publiez jamais une URI MongoDB, un nom d’utilisateur ou un mot de passe dans GitHub, dans un rapport ou dans une capture d’écran.

Les identifiants doivent être configurés localement. Les fichiers `.pbix` sont partagés séparément et ne doivent pas être ajoutés au dépôt s’ils contiennent une connexion privée.

## Documentation du dépôt

- `powerbi/tables_dax.md` décrit les tables calculées ;
- `powerbi/mesures_dax.md` décrit les mesures du rapport ;
- `powerbi/requetes_power_query.md` décrit la préparation des données ;
- `scripts/controle_qualite.js` contient des contrôles de qualité ;
- `scripts/validation_ca.js` compare les principaux totaux MongoDB aux résultats Power BI.