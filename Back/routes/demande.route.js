const express = require("express");
const {
  setDemande,
  getDemande,
  validerDemande,
  refuserDemande,
} = require("../controllers/demandes.controller");
const router = express.Router();

router.post("/", setDemande);
router.get("/", getDemande);
router.post("/valider/:idDmd", validerDemande);
router.post("/refuser/:idDmd", refuserDemande);

module.exports = router;
