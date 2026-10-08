const express = require("express");
const c = require("../controllers/historique.controller");
const router = express.Router();

router.get("/", c.getHistorique);
router.delete("/", c.clearHistorique);

module.exports = router;
