const mongoose = require("mongoose");

const historiqueSchema = mongoose.Schema(
  {
    client: { type: String, required: true },
    equipement: { type: String },
    nombre: { type: Number },
    action: { type: String, required: true },
    statut: { type: String, required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("historique", historiqueSchema);
