const Historique = require("../models/historique.model");

module.exports.getHistorique = async (req, res) => {
  try {
    res.status(200).json(await Historique.find().sort({ date: -1 }).select("-__v"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

module.exports.clearHistorique = async (req, res) => {
  try {
    await Historique.deleteMany({});
    res.status(200).json({ message: "Historique supprimé avec succès" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
