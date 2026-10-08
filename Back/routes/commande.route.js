const express = require("express");
const c = require("../controllers/commande.controller");
const router = express.Router();

router.get("/", c.getCommandes);
router.get("/:id", c.getCommandesClient);
router.post("/", c.createCommande);
router.put("/:id", c.validerCommande);
router.delete("/effacer/:id", c.effacerCommande);
router.delete("/:id", c.annulerCommande);

module.exports = router;
