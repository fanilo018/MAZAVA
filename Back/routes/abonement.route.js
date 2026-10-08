const express = require("express");
const c = require("../controllers/abonement.controller");
const router = express.Router();

router.get("/", c.getAbonements);
router.post("/", c.createAbonement);
router.delete("/:id", c.finishAbonement);

module.exports = router;
