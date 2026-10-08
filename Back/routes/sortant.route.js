const express = require("express");
const {
  setSortant,
  getSortant,
  getTest,
  setModifSortant,
  setSupprSortant,
  getDepGp,
  getTop,
} = require("../controllers/sortant.controller");
const router = express.Router();

router.post("/", setSortant);

router.get("/", getSortant);

router.get("/statDep", getDepGp);

router.get("/top", getTop);

router.get("/test/:id", getTest);

router.post("/modif/:id", setModifSortant);

router.post("/suppr/:id", setSupprSortant);

module.exports = router;
