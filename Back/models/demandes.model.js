const mongoose = require("mongoose");

const demandeSchema = mongoose.Schema(
  {
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    cin: { type: String, required: false },
    adresse: { type: String, required: false },
    telephone: { type: String, required: false },
    statu: { type: String, required: false, default: "Client" },
    pwd: { type: String, required: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

demandeSchema
  .virtual("tel")
  .get(function () {
    return this.telephone;
  })
  .set(function (v) {
    this.telephone = v;
  });

module.exports = mongoose.model("demandes", demandeSchema);
