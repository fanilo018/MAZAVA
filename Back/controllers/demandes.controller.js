const UtilisateurModel = require("../models/utilisateur.model");
const DemandeModel = require("../models/demandes.model");
const bcrypt = require("bcrypt");

// Inscription : le front envoie { nom, prenom, cin, adresse, tel, pwd }
module.exports.setDemande = async (req, res) => {
  try {
    const { nom, prenom, cin, adresse, tel, telephone, pwd } = req.body || {};
    const phone = telephone || tel;
    if (!nom || !prenom || !cin || !adresse || !phone || !pwd) {
      return res.status(400).json({ message: "Donneés manquante ou vide !" });
    }

    // Doublon : même CIN ou même téléphone (demande en attente ou compte existant)
    const filtre = { $or: [{ cin }, { telephone: String(phone) }] };
    const doublon =
      (await DemandeModel.findOne(filtre)) ||
      (await UtilisateurModel.findOne(filtre));
    if (doublon) return res.sendStatus(409);

    const demande = await DemandeModel.create({
      nom,
      prenom,
      cin,
      adresse,
      telephone: String(phone),
      pwd: await bcrypt.hash(pwd, 10),
    });
    const out = demande.toJSON();
    delete out.pwd;
    return res.status(200).json(out);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
};

module.exports.getDemande = async (req, res) => {
  const response = await DemandeModel.find().select("-pwd").exec();
  res.status(200).json(response);
};

module.exports.validerDemande = async (req, res) => {
  try {
    const d = await DemandeModel.findById(req.params.idDmd);
    if (!d) return res.status(404).json({ error: "Demande introuvable" });

    await UtilisateurModel.create({
      nom: d.nom,
      prenom: d.prenom,
      cin: d.cin,
      adresse: d.adresse,
      telephone: d.telephone,
      statu: d.statu,
      pwd: d.pwd, // déjà hashé
    });
    await DemandeModel.deleteOne({ _id: d._id });
    res.status(200).json({ msg: "ok" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports.refuserDemande = async (req, res) => {
  await DemandeModel.deleteOne({ _id: req.params.idDmd }).exec();
  res.status(200).json({ msg: "Demande refuser" });
};
