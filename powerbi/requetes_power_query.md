# Préparation des données avec Power Query

## Requête `sales`

### Objectif

La collection MongoDB `sample_supplies.sales` contient une vente par document et un tableau `items` avec les articles de la vente. Pour l’analyse dans Power BI, le tableau `items` est développé afin d’obtenir une ligne par article vendu.

### Connexion et sécurité

La requête Power Query exécute un script Python avec `Python.Execute`. Le script lit la collection `sample_supplies.sales` et renvoie un DataFrame nommé `sales`.

L’URI MongoDB et le mot de passe ne sont pas enregistrés dans ce document. **Ne remplace pas la configuration de connexion par une URI réelle dans GitHub.**

### Script Python de préparation

Voici le pipeline utilisé pour aplatir les ventes. Pour une version partageable, l’URI est récupérée localement depuis la variable d’environnement `MONGODB_URI`.

```python
import os
import pandas as pd
from pymongo import MongoClient

MONGO_URI = os.environ["MONGODB_URI"]

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=15000
)

collection = client["sample_supplies"]["sales"]

pipeline = [
    {"$unwind": "$items"},
    {
        "$project": {
            "_id": 0,
            "sale_id": {"$toString": "$_id"},
            "sale_date": "$saleDate",
            "store_location": "$storeLocation",
            "purchase_method": "$purchaseMethod",
            "coupon_used": "$couponUsed",
            "customer_gender": "$customer.gender",
            "customer_age": "$customer.age",
            "customer_satisfaction": "$customer.satisfaction",
            "item_name": "$items.name",
            "item_price": {"$toDouble": "$items.price"},
            "item_quantity": "$items.quantity",
            "line_total": {
                "$multiply": [
                    {"$toDouble": "$items.price"},
                    "$items.quantity"
                ]
            }
        }
    }
]

try:
    sales = pd.DataFrame(list(collection.aggregate(pipeline)))
finally:
    client.close()
```

> La variable `MONGODB_URI` doit être définie localement avant de lancer Power BI. Elle ne doit pas être écrite dans ce fichier ni dans le dépôt.

### Transformations Power Query M

L’étape `Source` correspond au résultat du script Python exécuté par `Python.Execute`. Les étapes suivantes créent `sale_day` et définissent les types de données.

```powerquery
let
    sales1 = Source{[Name = "sales"]}[Value],

    #"Type modifié" =
        Table.TransformColumnTypes(
            sales1,
            {{"sale_date", type datetime}}
        ),

    #"sale_day ajouté" =
        Table.AddColumn(
            #"Type modifié",
            "sale_day",
            each DateTime.Date([sale_date]),
            type date
        ),

    #"Prix en nombre" =
        Table.TransformColumnTypes(
            #"sale_day ajouté",
            {{"item_price", type number}},
            "en-US"
        ),

    #"Total ligne en nombre" =
        Table.TransformColumnTypes(
            #"Prix en nombre",
            {{"line_total", type number}},
            "en-US"
        ),

    #"Types entiers" =
        Table.TransformColumnTypes(
            #"Total ligne en nombre",
            {
                {"customer_age", Int64.Type},
                {"customer_satisfaction", Int64.Type},
                {"item_quantity", Int64.Type}
            }
        )
in
    #"Types entiers"
```

### Résultat attendu

La table préparée contient notamment `sale_id`, `sale_day`, `store_location`, `purchase_method`, `coupon_used`, les informations client et les colonnes article. Chaque ligne représente un article d’une vente.

Sur le dataset complet, on obtient environ **5 000 ventes** et **27 438 lignes d’articles**.