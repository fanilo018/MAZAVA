const mongoose = require("mongoose");

const commandeSchema = mongoose.Schema(
  {
    client: { type: String, required: true }, // _id de l'utilisateur
    equipement: { type: String, required: true }, // _id de l'équipement
    nombre: { type: Number, required: true, min: 1 },
    date: { type: Date, required: true },
    statut: {
      type: String,
      enum: ["En attente", "Livrée", "Annulée"],
      default: "En attente",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("commande", commandeSchema);
