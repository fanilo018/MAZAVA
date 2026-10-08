const express = require("express");
const c = require("../controllers/equipement.controller");
const router = express.Router();

router.get("/", c.getEquipements);
router.post("/", c.createEquipement);
router.put("/:id", c.updateEquipement);
router.delete("/:id", c.deleteEquipement);

module.exports = router;
