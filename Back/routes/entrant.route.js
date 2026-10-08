const express = require("express");
const {
  setEntrant,
  getEntrant,
  getOne,
  getTest,
  setModifEntrant,
  setSupprEntrant,
  getArrGp,
  getTop,
} = require("../controllers/entrant.controller");

const router = express.Router();

router.get("/", getEntrant);

router.get("/statArr", getArrGp);

router.get("/top", getTop);

router.post("/", setEntrant);

router.post("/modif/:id", setModifEntrant);

router.post("/suppr/:id", setSupprEntrant);

router.post("/getView", getOne);

router.get("/test/:id", getTest);

module.exports = router;
