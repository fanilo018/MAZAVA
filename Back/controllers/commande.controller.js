const Commande = require("../models/commande.model");
const Equipement = require("../models/equipement.model");
const Abonement = require("../models/abonement.model");
const Historique = require("../models/historique.model");

// Admin : commandes à traiter
module.exports.getCommandes = async (req, res) => {
  try {
    res
      .status(200)
      .json(await Commande.find({ statut: "En attente" }).sort({ date: 1 }).select("-__v"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Client : toutes ses commandes (tous statuts)
module.exports.getCommandesClient = async (req, res) => {
  try {
    res
      .status(200)
      .json(await Commande.find({ client: req.params.id }).sort({ createdAt: -1 }).select("-__v"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Le front envoie { client, equipement, dateCmd, nombreCmd }
module.exports.createCommande = async (req, res) => {
  try {
    const { client, equipement, dateCmd, nombreCmd } = req.body || {};
    const n = Number(nombreCmd);
    if (!client || !equipement || !dateCmd || !(n > 0)) {
      return res.status(400).json({ message: "Champs manquants" });
    }
    // Le stock est réservé dès la commande (décrément atomique)
    const eq = await Equipement.findOneAndUpdate(
      { _id: equipement, stockages: { $gte: n } },
      { $inc: { stockages: -n } }
    );
    if (!eq) return res.status(409).json({ message: "Stock épuisé" });

    const cmd = await Commande.create({
      client,
      equipement,
      nombre: n,
      date: new Date(dateCmd),
    });
    res.status(201).json(cmd);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Admin "Valider" : la commande est livrée et devient un abonnement
module.exports.validerCommande = async (req, res) => {
  try {
    const cmd = await Commande.findOneAndUpdate(
      { _id: req.params.id, statut: "En attente" },
      { statut: "Livrée" },
      { new: true }
    );
    if (!cmd) return res.status(404).json({ error: "Commande introuvable ou déjà traitée" });

    const eq = await Equipement.findById(cmd.equipement);
    const retoure = new Date(cmd.date);
    retoure.setDate(retoure.getDate() + (eq?.delais || 0));

    await Abonement.create({
      client: cmd.client,
      equipement: cmd.equipement,
      nombre: cmd.nombre,
      retoure,
    });
    await Historique.create({
      client: cmd.client,
      equipement: cmd.equipement,
      nombre: cmd.nombre,
      action: "Commande",
      statut: "Livrée",
    });
    res.status(200).json(cmd);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// "Annuler" (client ou admin) : le stock réservé est remis
module.exports.annulerCommande = async (req, res) => {
  try {
    const cmd = await Commande.findOneAndUpdate(
      { _id: req.params.id, statut: "En attente" },
      { statut: "Annulée" },
      { new: true }
    );
    if (!cmd) return res.status(404).json({ error: "Commande introuvable ou déjà traitée" });

    await Equipement.findByIdAndUpdate(cmd.equipement, { $inc: { stockages: cmd.nombre } });
    await Historique.create({
      client: cmd.client,
      equipement: cmd.equipement,
      nombre: cmd.nombre,
      action: "Commande",
      statut: "Annulée",
    });
    res.status(200).json(cmd);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Client "Effacer" : supprime une commande déjà traitée de sa liste
module.exports.effacerCommande = async (req, res) => {
  try {
    const r = await Commande.deleteOne({ _id: req.params.id, statut: { $ne: "En attente" } });
    if (!r.deletedCount) return res.status(404).json({ error: "Commande introuvable" });
    res.status(200).json({ message: "Commande effacée" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
