require("dotenv").config();
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const Users = require("../models/utilisateur.model");

(async () => {
  const [tel, motdepasse, nom = "Admin", prenom = "Shoot"] = process.argv.slice(2);
  if (!tel || !motdepasse) {
    return console.log("Usage: node scripts/create-admin.js <telephone> <motdepasse> [nom] [prenom]");
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  } catch (e) {
    return console.log(" MongoDB injoignable. Est-il démarré ? Vérifiez MONGODB_URI dans .env\n", e.message);
  }

  const pwd = await bcrypt.hash(motdepasse, 10);
  let admin = await Users.findOne({ telephone: String(tel) });
  if (admin) {
    admin.pwd = pwd;
    await admin.save();
  } else {
    admin = await Users.create({
      nom, prenom, telephone: String(tel),
      cin: "ADMIN", adresse: "-", statu: "Administrateur", pwd,
    });
  }

  const envPath = path.join(__dirname, "..", ".env");
  let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
  if (/^ID_ADMIN\s*=.*$/m.test(env)) env = env.replace(/^ID_ADMIN\s*=.*$/m, `ID_ADMIN=${admin._id}`);
  else env = env.replace(/\s*$/, "") + `\nID_ADMIN=${admin._id}\n`;
  fs.writeFileSync(envPath, env);

  console.log(` Admin prêt : tel ${tel} (id ${admin._id})`);
  console.log(" ID_ADMIN mis à jour dans .env — redémarrez le serveur.");
  await mongoose.disconnect();
})();