const Abonement = require("../models/abonement.model");
const Equipement = require("../models/equipement.model");
const Users = require("../models/utilisateur.model");
const Historique = require("../models/historique.model");

module.exports.getAbonements = async (req, res) => {
  try {
    res.status(200).json(await Abonement.find().select("-__v"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Le front envoie { cin, equipement, nombre, retoure }
module.exports.createAbonement = async (req, res) => {
  try {
    const { cin, equipement, nombre, retoure } = req.body || {};
    const n = Number(nombre);
    if (!cin || !equipement || !(n > 0) || !retoure) {
      return res.status(400).json({ message: "Champs manquants" });
    }
    const client = await Users.findOne({ cin });
    if (!client) return res.status(404).json({ message: "Client introuvable" });

    // Décrément atomique : échoue (409) si le stock est insuffisant
    const eq = await Equipement.findOneAndUpdate(
      { _id: equipement, stockages: { $gte: n } },
      { $inc: { stockages: -n } }
    );
    if (!eq) return res.status(409).json({ message: "Stock insuffisant" });

    const ab = await Abonement.create({
      client: String(client._id),
      equipement,
      nombre: n,
      retoure: new Date(retoure),
    });
    await Historique.create({
      client: String(client._id),
      equipement,
      nombre: n,
      action: "Abonnement",
      statut: "Livrée",
    });
    res.status(201).json(ab);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// "Terminer" un abonnement : le matériel revient en stock
module.exports.finishAbonement = async (req, res) => {
  try {
    const ab = await Abonement.findByIdAndDelete(req.params.id);
    if (!ab) return res.status(404).json({ error: "Abonnement introuvable" });
    await Equipement.findByIdAndUpdate(ab.equipement, { $inc: { stockages: ab.nombre } });
    await Historique.create({
      client: ab.client,
      equipement: ab.equipement,
      nombre: ab.nombre,
      action: "Fin d'abonnement",
      statut: "Terminé",
    });
    res.status(200).json({ message: "Abonnement terminé" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
