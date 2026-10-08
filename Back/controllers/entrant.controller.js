const entrantModel = require("../models/entrant.model");

module.exports.setEntrant = async (req, res) => {
  const { provenance, numCorr, nature, datecorr, image } = req.body;
  console.log(provenance, numCorr, nature, datecorr);
  try {
    const newEntrant = await entrantModel.create({
      provenance: provenance,
      num_correspondance: numCorr,
      nature: nature,
      date_correspondance: datecorr,
      imageEntrant: image,
    });
    res.status(200).json(newEntrant);
  } catch (error) {
    res.json({ status: 500, error });
  }
};

module.exports.setModifEntrant = async (req, res) => {
  const { provenance, numCorr, nature, datecorr, selectedImage } = req.body;
  const id = req.params.id;

  try {
    // Utiliser findOneAndUpdate ou findByIdAndUpdate pour mettre à jour l'entrée
    const updatedEntrant = await entrantModel.findByIdAndUpdate(
      id,
      {
        provenance: provenance,
        num_correspondance: numCorr,
        nature: nature,
        date_correspondance: datecorr,
        imageEntrant: selectedImage,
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

module.exports.getEntrant = async (req, res) => {
  entrantModel
    .find()
    .select("-__v")
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((err) => res.json(err));
};

module.exports.getArrGp = async (req, res) => {
  try {
    const aggregation = [
      {
        $group: {
          _id: "$provenance", // Regrouper par champ "provenance"
          nombre: { $sum: 1 }, // Compter le nombre d'éléments dans chaque groupe
        },
      },
    ];

    const data = await entrantModel.aggregate(aggregation);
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
        // Grouper par champ "provenance"
        $group: {
          _id: "$provenance",
          nombre: { $sum: 1 }, // Compter le nombre d'éléments dans chaque groupe
        },
      },
      {
        // Trier par nombre décroissant
        $sort: { nombre: -1 },
      },
      {
        // Limiter à un seul document (la provenance la plus fréquente)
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
    const data = await entrantModel.aggregate(aggregation);

    // Étape 3 : Gérer les erreurs et retourner la provenance et son nombre
    if (data.length === 0) {
      // Si aucun document n'est trouvé, retourner une valeur vide
      return res.status(200).json([]);
    } else {
      // Si un document est trouvé, retourner la provenance et son nombre
      const { _id: provenance, nombre } = data[0];
      return res.status(200).json({ provenance, nombre });
    }
  } catch (error) {
    // Gérer les erreurs et les afficher dans la console
    console.error(error);
    return res.status(500).json({ error: "Une erreur est survenue." });
  }
};

module.exports.setSupprEntrant = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedEntrant = await entrantModel.findByIdAndDelete(id);

    if (deletedEntrant) {
      res.status(200).json({ message: "Entrée supprimée avec succès" });
    } else {
      res.status(404).json({ error: "Entrée non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports.getOne = async (req, res) => {
  console.log(req.body.id);
  entrantModel
    .findOne({ _id: req.body.id })
    .select("-__v -_id")
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((err) => res.json(err));
};

module.exports.getTest = async (req, res) => {
  console.log(req.params.id);
  const id = req.params.id;
  entrantModel
    .findOne({ _id: id })
    .select("-__v -_id")
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((err) => res.json(err));
};
