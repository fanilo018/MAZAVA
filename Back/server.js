const connectToMongoDb = require("./config/db");
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const socket = require("socket.io");
require("dotenv").config();
const PORT = process.env.PORT;

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    // origin: "http://192.168.43.23:3000",
    // origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    exposedHeaders: ["Authorization"],
  })
);

// ! SESSION
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);
connectToMongoDb();

// ! MIDLEWARE
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: false }));

// ! ROUTES BACK_END
app.use("/users", require("./routes/users.route"));
app.use("/login", require("./routes/login.route"));
app.use("/entrant", require("./routes/entrant.route"));
app.use("/sortant", require("./routes/sortant.route"));
app.use("/inscrire", require("./routes/signUp.route"));
app.use("/demandes", require("./routes/demande.route"));
app.use("/messages", require("./routes/messages.route"));
app.use("/dashboard", require("./routes/dashboard.route"));
app.use("/equipement", require("./routes/equipement.route"));
app.use("/abonement", require("./routes/abonement.route"));
app.use("/commande", require("./routes/commande.route"));
app.use("/historique", require("./routes/historique.route"));
app.use("/sauvegarde", require("./routes/sauvegarde.route"));

app.get("/", (req, res) => {
  // console.log(req.session.nom);
  return res.json({ msg: "teste" });
});
// ! --------------------------------------------------

const server = app.listen(
  PORT,
  () => console.log("\n 🖥️   Serveur => http://localhost:" + PORT + "\n")
  // console.log("\n 🖥️   Serveur => http://192.168.43.161:" + PORT + "\n")
);
