const sortantModel = require("../models/sortant.model");

module.exports.setSortant = async (req, res) => {
  const { destination, nature, image } = req.body;
  try {
    const newSortant = await sortantModel.create({
      destination: destination,
      nature: nature,
      imageSortant: image,
    });
    res.status(200).json(newSortant);
  } catch (error) {
    res.json({ status: 500, error });
  }
};

module.exports.getDepGp = async (req, res) => {
  try {
    const aggregation = [
      {
        $group: {
          _id: "$destination", // Regrouper par champ "destination"
          nombre: { $sum: 1 }, // Compter le nombre d'éléments dans chaque groupe
        },
      },
    ];

    const data = await sortantModel.aggregate(aggregation);
    // return data;
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return [];
  }
};

module.exports.getTop = async (req, res) => {
  try {
    // Étape 1 : Définir la pipeline d'agrégation
    const aggregation = [
      {
        // Grouper par champ "destination"
        $group: {
          _id: "$destination",
          nombre: { $sum: 1 }, // Compter le nombre d'éléments dans chaque groupe
        },
      },
      {
        // Trier par nombre décroissant
        $sort: { nombre: -1 },
      },
      {
        // Limiter à un seul document (la destination la plus fréquente)
        $limit: 1,
      },
      {
        // Projeter uniquement les champs "_id" et "nombre"
        $project: {
          _id: 1,
          nombre: 1,
        },
      },
    ];

    // Étape 2 : Exécuter l'agrégation et récupérer les données
    const data = await sortantModel.aggregate(aggregation);

    // Étape 3 : Gérer les erreurs et retourner la destination et son nombre
    if (data.length === 0) {
      // Si aucun document n'est trouvé, retourner une valeur vide
      return res.status(200).json([]);
    } else {
      // Si un document est trouvé, retourner la destination et son nombre
      const { _id: destination, nombre } = data[0];
      return res.status(200).json({ destination, nombre });
    }
  } catch (error) {
    // Gérer les erreurs et les afficher dans la console
    console.error(error);
    return res.status(500).json({ error: "Une erreur est survenue." });
  }
};

module.exports.getSortant = async (req, res) => {
  sortantModel
    .find()
    .select("-__v")
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((err) => res.json(err));
};

module.exports.setModifSortant = async (req, res) => {
  const { destination, nature, selectedImage } = req.body;
  const id = req.params.id;

  try {
    // Utiliser findOneAndUpdate ou findByIdAndUpdate pour mettre à jour l'entrée
    const updatedEntrant = await sortantModel.findByIdAndUpdate(
      id,
      {
        destination: destination,
        nature: nature,
        imageSortant: selectedImage,
      },
      { new: true }
    ); // Option {new: true} pour retourner le document mis à jour

    if (updatedEntrant) {
      res.status(200).json(updatedEntrant);
    } else {
      res.status(404).json({ error: "Entrée non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports.getTest = async (req, res) => {
  console.log(req.params.id);
  const id = req.params.id;
  sortantModel
    .findOne({ _id: id })
    .select("-__v -_id")
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((err) => res.json(err));
};

module.exports.setSupprSortant = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedSortant = await sortantModel.findByIdAndDelete(id);

    if (deletedSortant) {
      res.status(200).json({ message: "Sortant supprimée avec succès" });
    } else {
      res.status(404).json({ error: "Sortant non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
