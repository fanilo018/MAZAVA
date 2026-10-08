const mongoose = require("mongoose");

const abonementSchema = mongoose.Schema(
  {
    client: { type: String, required: true },
    equipement: { type: String, required: true },
    nombre: { type: Number, required: true, min: 1 },
    retoure: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("abonement", abonementSchema);
