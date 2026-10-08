const messagesModel = require("../models/messages.model");

module.exports.addMessage = async (req, res) => {
  const { from, to, message } = req.body;
  // console.log("🚀 ~ module.exports.addMessage= ~ { from, to, message }:", {
  //   from,
  //   to,
  //   message,
  // });
  await messagesModel
    .create({
      message: { text: message },
      users: [from, to],
      sender: from,
    })
    .then((result) => {
      if (result) return res.json({ msg: "Message ajouter avec succè" });
    })
    .catch((err) => {
      console.log("🚀 ~ module.exports.addMessage= ~ err:", err);
      res.json({
        msg: "Erreur lors de l'enregistrement des messages vers la B.D",
      });
    });
};
module.exports.getAllMessage = async (req, res, next) => {
  try {
    const { from, to } = req.body;
    const messages = await messagesModel
      .find({
        users: {
          $all: [from, to],
        },
      })
      .sort({ updateAt: 1 });
    const projectMessages = messages.map((msg) => {
      return {
        fromSelf: msg.sender.toString() === from,
        message: msg.message.text,
      };
    });
    res.json(projectMessages);
  } catch (ex) {
    next(ex);
  }
};
