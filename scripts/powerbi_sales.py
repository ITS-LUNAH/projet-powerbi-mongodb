# Script Power BI : MongoDB Atlas (sample_supplies.sales) -> table aplatie
# Usage : Accueil > Obtenir les données > Script Python > coller ce code
# Prérequis : pip install pymongo pandas
#
# ATTENTION : ne partagez jamais ce script (Git, rapport, captures) avec le
# vrai mot de passe. Remplacez-le juste avant de l'exécuter.

import pandas as pd
from pymongo import MongoClient

# Chaîne de connexion Atlas (remplacez utilisateur, motdepasse et cluster)
MONGO_URI = "XXXXXXXXX "

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=15000)
collection = client["sample_supplies"]["sales"]

# Pipeline : un document = une vente, on le transforme en une ligne par article
pipeline = [
    {"$unwind": "$items"},
    {"$project": {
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
        # Decimal128 -> double (Power BI ne gère pas bien Decimal128)
        "item_price": {"$toDouble": "$items.price"},
        "item_quantity": "$items.quantity",
        "line_total": {"$multiply": [
            {"$toDouble": "$items.price"},
            "$items.quantity"
        ]}
    }}
]

# Table finale lue par Power BI
sales = pd.DataFrame(list(collection.aggregate(pipeline)))

client.close()
