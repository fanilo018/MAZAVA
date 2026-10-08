const UtilisateurModel = require("../models/utilisateur.model");
const fsPromises = require("fs").promises;
const path = require("path");
const bcrypt = require("bcrypt");

module.exports.setUtilisteurs = async (req, res) => {
  const { nom, prenom, statu, pwd } = req.body;
  const pwdVCrypted = await bcrypt.hash(pwd, 10);
  if (!nom || !prenom || !statu || !pwd) {
    res.status(400).json({ message: "Donneés manquante ou vide !" });
    console.log("Données vide");
  } else {
    //! Check doublant
    const check = await UtilisateurModel.find({
      nom: nom,
      prenom: prenom,
      statu: statu,
      // pwd: pwdVCrypted,
    }).exec();
    if (check.length) {
      res.sendStatus(409);
    } else {
      const utilisateur = await UtilisateurModel.create({
        nom: nom,
        prenom: prenom,
        statu: statu,
        pwd: pwdVCrypted,
      });
      res.status(200).json(utilisateur);
      console.log("User saved ✔️");
    }
  }
};
