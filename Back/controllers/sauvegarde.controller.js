const fs = require("fs");
const { exec } = require("child_process");
const zlib = require("zlib");
const usersModel = require("../models/utilisateur.model");
const entrantModel = require("../models/entrant.model");
const sortantModel = require("../models/sortant.model");
const demandetModel = require("../models/demandes.model");
const messagestModel = require("../models/messages.model");
const bcrypt = require("bcrypt");
const moment = require("moment");

module.exports.setBackUp = async (req, res) => {
  try {
    const { pwd, idAdmin } = req.body;
    const user = await usersModel.findById(idAdmin);
    if (!user) {
      throw new Error("Utilisateur introuvable");
    }
    const validPassword = await bcrypt.compare(pwd, user.pwd);
    if (!validPassword) {
      res.status(401).json({ success: false, message: "Incorrect password" });
      return;
    }

    const collectionsData = await Promise.all([
      usersModel.find().lean(),
      entrantModel.find().lean(),
      sortantModel.find().lean(),
      demandetModel.find().lean(),
      messagestModel.find().lean(),
    ]);

    const data = {
      utilisateurs: collectionsData[0],
      courrier_entrants: collectionsData[1],
      courrier_sortants: collectionsData[2],
      demandes: collectionsData[3],
      messages: collectionsData[4],
    };

    res.status(200).json(data); // Envoie des données vers le front-end
  } catch (error) {
    console.error(
      `Erreur lors de la sauvegarde de la base de données : ${error.message}`
    );
    res.status(500).json({ message: "Erreur lors de la sauvegarde" });
  }
};

function saveBackup(data, fileName) {
  try {
    fs.writeFileSync(fileName, JSON.stringify(data));
    console.log(`Backup saved successfully to ${fileName}`);
  } catch (error) {
    console.error(`Error saving backup file: ${error.message}`);
    throw new Error(
      `Erreur d'écriture du fichier de sauvegarde : ${error.message}`
    );
  }
}
