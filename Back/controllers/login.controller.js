const Users = require("../models/utilisateur.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const bcrypt = require("bcrypt");

module.exports.logged = async (req, res) => {
  try {
    // Le front envoie { tel, password } (ancien format : { utilisateur, password })
    const { tel, utilisateur, password } = req.body || {};
    if ((!tel && !utilisateur) || !password) {
      return res.status(400).json({ error: "Champs manquants" });
    }

    const foundUser = await Users.findOne(
      tel ? { telephone: String(tel) } : { nom: utilisateur }
    ).exec();

    // 401 (et non 404) : le front n'affiche une erreur que pour ce code
    if (!foundUser) {
      return res.status(401).send("Mot de passe incorrect");
    }

    const passwordMatch = await bcrypt.compare(password, foundUser.pwd);
    if (!passwordMatch) {
      return res.status(401).send("Mot de passe incorrect");
    }

    // Admin = l'utilisateur dont l'_id est ID_ADMIN dans le .env
    const isAdmin = String(foundUser._id) === String(process.env.ID_ADMIN);
    req.session.nom = foundUser.nom;

    const token = jwt.sign(
      { nom: foundUser.nom, id: foundUser._id, admin: isAdmin },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" }
    );

    const user = foundUser.toJSON();
    delete user.pwd;
    delete user.refreshToken;

    return res.json({
      Logged: true,
      connected: isAdmin ? "admin" : "user", // lu par Login.jsx et Sidebar.jsx
      nom: foundUser.nom,
      user,
      token,
    });
  } catch (error) {
    console.error("Erreur login :", error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
};
