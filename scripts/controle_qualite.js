use sample_supplies

// Nombre total de ventes
db.sales.countDocuments()

// Valeurs manquantes (le résultat attendu est 0 pour chacune)
db.sales.countDocuments({ "customer.satisfaction": { $exists: false } })
db.sales.countDocuments({ "customer.age": { $exists: false } })
db.sales.countDocuments({ storeLocation: { $exists: false } })

// Ventes sans article
db.sales.countDocuments({ items: { $size: 0 } })

// Valeurs possibles des champs catégoriels
db.sales.distinct("storeLocation")
db.sales.distinct("purchaseMethod")
db.sales.distinct("customer.gender")

// Répartition par méthode d'achat
db.sales.aggregate([{ $group: { _id: "$purchaseMethod", n: { $sum: 1 } } }])

//Vérification sur les doublon
db.sales.aggregate([
  { $group: { _id: "$_id", n: { $sum: 1 } } },
  { $match: { n: { $gt: 1 } } }
])
