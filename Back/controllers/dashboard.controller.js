const EntrantModel = require("../models/entrant.model");
const SortantModel = require("../models/sortant.model");

module.exports.getCardEntrant = async (req, res) => {
  EntrantModel.find()
    .then((response) => {
      res.status(200).json(response.length);
    })
    .catch(() => {
      res.json({ msg: "Le courrier entrant n'existe pas" });
    });
};

module.exports.getCardSortant = async (req, res) => {
  SortantModel.find()
    .then((response) => {
      res.status(200).json(response.length);
    })
    .catch(() => {
      res.json({ msg: "Le courrier sortant n'existe pas" });
    });
};

module.exports.getCardEntrantNow = async (req, res) => {
  EntrantModel.find()
    .then((response) => {
      res.status(200).json(response.length);
    })
    .catch(() => {
      res.json({ msg: "Le courrier entrant n'existe pas" });
    });
};

module.exports.getCardSortantNow = async (req, res) => {
  SortantModel.find()
    .then((response) => {
      res.status(200).json(response.length);
    })
    .catch(() => {
      res.json({ msg: "Le courrier sortant n'existe pas" });
    });
};

// ! Teste ajout aujourd'hui
// module.exports.getCardEntrantNow = async (req, res) => {
//   EntrantModel.find()
//     .sort({ date_darriver: -1 })
//     .select("-imageEntrant")
//     // .limit(2)
//     .then((response) => {
//       // res.status(200).json(response.length);
//       res.status(200).json(response);
//     })
//     .catch(() => {
//       res.json({ msg: "Le courrier entrant n'existe pas" });
//     });
// };
// module.exports.getCardEntrantNow = async (req, res) => {
//   EntrantModel.find()
//     // .sort({ date_darriver: { $date: "$today" } })
//     .sort({ date_darriver })
//     .select("-imageEntrant")
//     // .limit(2)
//     .then((response) => {
//       // res.status(200).json(response.length);
//       res.status(200).json(response);
//     })
//     .catch(() => {
//       res.json({ msg: "Le courrier entrant n'existe pas" });
//     });
// };
