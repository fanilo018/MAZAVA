// Usage : node scripts/set-admin-tel.js 0341234567
// Associe un numéro de téléphone au compte admin (_id = ID_ADMIN dans .env)
// afin de pouvoir se connecter avec le formulaire du front (champ Téléphone).
require("dotenv").config();
const mongoose = require("mongoose");
const Users = require("../models/utilisateur.model");

(async () => {
  const tel = process.argv[2];
  if (!tel) return console.log("Usage: node scripts/set-admin-tel.js <telephone>");
  await mongoose.connect(process.env.MONGODB_URI);
  const r = await Users.findByIdAndUpdate(process.env.ID_ADMIN, { telephone: tel }, { new: true });
  console.log(r ? `✔ Admin "${r.nom}" -> tel ${r.telephone}` : "❌ Admin introuvable (ID_ADMIN)");
  await mongoose.disconnect();
})();
