const express = require("express");
const { setBackUp } = require("../controllers/sauvegarde.controller");

const router = express.Router();

router.post("/", setBackUp);

module.exports = router;
