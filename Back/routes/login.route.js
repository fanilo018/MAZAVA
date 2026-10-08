const express = require("express");
const { logged, setSession } = require("../controllers/login.controller");
const router = express.Router();

router.post("/", logged);

module.exports = router;
