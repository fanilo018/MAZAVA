const usersModel = require("../models/utilisateur.model");
const bcrypt = require("bcrypt");

module.exports.getUsers = async (req, res) => {
  try {
    // Ne jamais renvoyer les mots de passe hashés
    const response = await usersModel.find().select("-__v -pwd -refreshToken");
    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports.supprUsers = async (req, res) => {
  try {
    const deletedUser = await usersModel.findByIdAndDelete(req.params.id);
    if (deletedUser) {
      res.status(200).json({ message: "Utilisateur supprimée avec succès" });
    } else {
      res.status(404).json({ error: "Utilisateur non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports.getOne = async (req, res) => {
  try {
    const u = await usersModel
      .findById(req.params.id)
      .select("-pwd -__v -refreshToken");
    if (u) res.status(200).json(u);
    else res.status(404).json({ error: "Utilisateur non trouvée" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Le front (admin et client) envoie l'objet utilisateur modifié, sans mot de passe.
// Le mot de passe ne change que si "pwd" (actuel) et "newPwd" sont fournis.
module.exports.modifOne = async (req, res) => {
  try {
    const { nom, prenom, cin, adresse, tel, telephone, profile, pwd, newPwd } =
      req.body || {};
    const user = await usersModel.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvée" });

    if (newPwd) {
      const ok = pwd && (await bcrypt.compare(pwd, user.pwd));
      if (!ok) return res.status(401).json({ msg: "Mot de passe incorrect" });
      user.pwd = await bcrypt.hash(newPwd, 10);
    }
    if (nom) user.nom = nom;
    if (prenom) user.prenom = prenom;
    if (cin !== undefined) user.cin = cin;
    if (adresse !== undefined) user.adresse = adresse;
    const phone = tel ?? telephone;
    if (phone !== undefined && phone !== "") user.telephone = String(phone);
    if (profile) user.profile = profile;

    await user.save();
    const out = user.toJSON();
    delete out.pwd;
    delete out.refreshToken;
    res.status(200).json(out);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
