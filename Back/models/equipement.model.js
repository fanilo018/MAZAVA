const mongoose = require("mongoose");

const equipementSchema = mongoose.Schema(
  {
    nom: { type: String, required: true },
    detail: { type: String, required: true },
    type: { type: String, enum: ["service", "location"], required: true },
    prix: { type: Number, default: 0 },
    delais: { type: Number, default: 0 },
    stockages: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("equipement", equipementSchema);
