const express = require("express");
const router = express.Router();
const {
  addMessage,
  getAllMessage,
} = require("../controllers/messages.controller");

router.post("/sendmsg", addMessage);

router.post("/getmsg", getAllMessage);

module.exports = router;
