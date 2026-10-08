const express = require("express");
const {
  getUsers,
  supprUsers,
  getOne,
  modifOne,
} = require("../controllers/users.controller");
const router = express.Router();

router.get("/", getUsers);

router.post("/:id", supprUsers);

router.post("/get/:id", getOne);

router.post("/modif/:id", modifOne);

module.exports = router;
