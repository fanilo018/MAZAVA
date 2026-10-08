const mongoose = require("mongoose");
require("dotenv").config();

const utilisateurSchema = mongoose.Schema(
  {
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    cin: { type: String, required: false },
    adresse: { type: String, required: false },
    telephone: { type: String, required: false, index: true },
    statu: { type: String, required: false, default: "Client" },
    profile: {
      type: String,
      required: false,
      default: process.env.DEFAULT_IMAGE,
    },
    pwd: { type: String, required: true },
    refreshToken: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Le front utilise "tel" (login, inscription) ET "telephone" (affichage) :
// "tel" est un alias de "telephone".
utilisateurSchema
  .virtual("tel")
  .get(function () {
    return this.telephone;
  })
  .set(function (v) {
    this.telephone = v;
  });

module.exports = mongoose.model("utilisateur", utilisateurSchema);
