const express = require("express");
const { setUtilisteurs } = require("../controllers/utilisateur.controller");
const router = express.Router();

router.post("/", setUtilisteurs);

module.exports = router;
