const express = require("express");
const {
  getCardEntrant,
  getCardSortant,
  getCardSortantNow,
  getCardEntrantNow,
} = require("../controllers/dashboard.controller");

const router = express.Router();

router.get("/cardEntrant", getCardEntrant);
router.get("/cardSortant", getCardSortant);

router.get("/cardEntrantNow", getCardEntrantNow);
router.get("/cardSortantNow", getCardSortantNow);

module.exports = router;
