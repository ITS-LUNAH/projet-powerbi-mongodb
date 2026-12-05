// À exécuter dans mongosh après connexion à Atlas.
// Ne jamais mettre l'URI ou le mot de passe dans ce fichier.

db.getSiblingDB("sample_supplies").sales.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: null,
      nb_lignes: { $sum: 1 },
      quantite_vendue: { $sum: "$items.quantity" },
      chiffre_affaires: {
        $sum: {
          $multiply: [
            { $toDouble: "$items.price" },
            "$items.quantity"
          ]
        }
      },
      ventes: { $addToSet: "$_id" }
    }
  },
  {
    $project: {
      _id: 0,
      nb_ventes: { $size: "$ventes" },
      nb_lignes: 1,
      quantite_vendue: 1,
      chiffre_affaires: { $round: ["$chiffre_affaires", 2] }
    }
  }
]).forEach(printjson);