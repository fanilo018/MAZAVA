const Equipement = require("../models/equipement.model");

const CHAMPS = ["nom", "detail", "type", "prix", "delais", "stockages"];
const pick = (body) =>
  Object.fromEntries(CHAMPS.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));

module.exports.getEquipements = async (req, res) => {
  try {
    res.status(200).json(await Equipement.find().select("-__v"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

module.exports.createEquipement = async (req, res) => {
  try {
    const data = pick(req.body || {});
    if (!data.nom || !data.detail || !data.type) {
      return res.status(400).json({ message: "Champs manquants" });
    }
    res.status(201).json(await Equipement.create(data));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

module.exports.updateEquipement = async (req, res) => {
  try {
    const eq = await Equipement.findByIdAndUpdate(req.params.id, pick(req.body || {}), {
      new: true,
      runValidators: true,
    });
    if (!eq) return res.status(404).json({ error: "Équipement introuvable" });
    res.status(200).json(eq);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

module.exports.deleteEquipement = async (req, res) => {
  try {
    const eq = await Equipement.findByIdAndDelete(req.params.id);
    if (!eq) return res.status(404).json({ error: "Équipement introuvable" });
    res.status(200).json({ message: "Équipement supprimé" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
