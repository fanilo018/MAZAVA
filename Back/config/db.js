const mongoose = require("mongoose");
require("dotenv").config();

const connectToMongoDb = async () => {
  // mongoose.set("strictQuery", false);
  // mongoose.connect(process.env.MONGODB_URI, {});
  // const db = mongoose.connection;
  // db.on("error", (error, any) => console.log(error));
  // db.once("open", () => console.log("#Connected to DB !"));
  // **********************************************
  mongoose.set("strictQuery", false);
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      console.log("⚡  Connection a la base de donnée avec succès \n");
    })
    .catch((e) => console.log("❌  Erreur => " + e));
  // **********************************************
};
module.exports = connectToMongoDb;
