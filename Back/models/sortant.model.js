const mongoose = require("mongoose");

// Fonction pour formater la date au format "03-12-2024"
const formaterDate = () => {
  const maintenant = new Date();
  const jour = maintenant.getDate().toString().padStart(2, "0");
  const mois = (maintenant.getMonth() + 1).toString().padStart(2, "0");
  const annee = maintenant.getFullYear();
  return `${jour}-${mois}-${annee}`;
};

const sortantSchema = mongoose.Schema({
  destination: {
    type: String,
    required: true,
  },
  nature: {
    type: String,
    required: true,
  },
  date_depart: {
    type: String,
    default: formaterDate,
    required: true,
  },
  bureau_exp: {
    type: String,
    default: "D.R.I",
    required: true,
  },
  imageSortant: {
    type: String,
    default: "VIDE",
    // required: true,
  },
});

module.exports = mongoose.model("courrier_sortants", sortantSchema);
