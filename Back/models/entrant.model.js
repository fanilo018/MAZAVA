const mongoose = require("mongoose");

// Fonction pour formater la date au format "03-12-2024"
const formaterDate = () => {
  const maintenant = new Date();
  const jour = maintenant.getDate().toString().padStart(2, "0");
  const mois = (maintenant.getMonth() + 1).toString().padStart(2, "0");
  const annee = maintenant.getFullYear();
  return `${jour}-${mois}-${annee}`;
};

const entrantSchema = mongoose.Schema({
  provenance: {
    type: String,
    required: true,
  },
  num_correspondance: {
    type: String,
    required: true,
  },
  date_darriver: {
    type: String,
    default: formaterDate,
    required: true,
  },
  nature: {
    type: String,
    required: true,
  },
  date_correspondance: {
    type: Date,
    required: true,
  },
  imageEntrant: {
    type: String,
    default: "VIDE",
    // required: true,
  },
});

module.exports = mongoose.model("courrier_entrants", entrantSchema);
