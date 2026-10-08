import React, { useEffect, useState } from "react";
import img from "../../assets/images/icons8_refuse_50px.png";
import styles from "../../components/utils/utils.module.css";
import Button from "../../components/utils/button";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

function AbonementClient() {
  const navigate = useNavigate();
  const [allAbonements, setallAbonements] = useState([]);
  const [state, setstate] = useState(false);
  const [allEquipement, setallEquipement] = useState([]);
  const [userConnected, setuserConnected] = useState({
    adresse: "",
    cin: "",
    createdAt: "",
    nom: "",
    prenom: "",
    pwd: "",
    telephone: "",
    updatedAt: "",
    _id: "",
  });

  useEffect(() => {
    const verification = JSON.parse(sessionStorage.getItem("auth"));
    if (verification) {
      setuserConnected(verification.user);
      axios
        .get("/abonement")
        .then((res) => {
          setallAbonements(res.data);
          console.log("🚀");
        })
        .catch((err) => {
          console.log("🚀 ~ useEffect ~ err:", err);
        });
    } else {
      navigate("/");
    }
  }, []);
  useEffect(() => {
    axios
      .get("/equipement")
      .then((res) => {
        setallEquipement(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, []);
  function formatDate(dateString) {
    if (!dateString) return "Date invalide"; // Gestion des valeurs nulles ou incorrectes

    // Créez un objet Date à partir de la chaîne de caractères
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      return "Date invalide"; // Vérification si la date est valide
    }

    // Options pour formater la date
    const options = {
      weekday: "long", // Nom complet du jour de la semaine
      day: "numeric", // Jour du mois (numérique)
      month: "long", // Nom complet du mois
      year: "numeric", // Année
    };

    // Retourne la date formatée
    return date.toLocaleDateString("fr-FR", options);
  }
  const handleFiltre = (filtre) => {
    if (filtre === "en_cours") {
      console.log("🚀 ~ handleFiltre ~ filtre:", filtre);
      setallAbonements(
        allAbonements
          .filter((a) => a.client === userConnected._id)
          .filter((a) => new Date(a.retoure) > new Date())
      );
    } else if (filtre === "en_retard") {
      console.log("🚀 ~ handleFiltre ~ filtre:", filtre);
      setallAbonements(
        allAbonements
          .filter((a) => a.client === userConnected._id)
          .filter((a) => new Date(a.retoure) < new Date())
      );
    } else if (filtre === "") {
      console.log("🚀 ~ handleFiltre ~ filtre:", filtre);
      setstate(!state);
    }
  };
  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Abonements</h1>
        <div className="flex items-center justify-between py-4 gap-10">
          <div className="flex gap-5">
            <select
              name="filtre"
              onChange={(e) => handleFiltre(e.target.value)}
              style={{ cursor: "pointer", width: "15rem" }}
              className={styles.input}
              id="filtre"
            >
              <option value="">Filtrer les abonements</option>
              <option value="en_cours">Abonements en cours</option>
              <option value="en_retard">Abonements en retard</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex gap-4 flex-wrap">
        {/* //! verif vide */}
        {allAbonements.filter((a) => a.client === userConnected._id).length >
        0 ? (
          <table className="w-full bg-white">
            <thead>
              <tr>
                <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                  Equipements
                </td>
                <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                  Nombres
                </td>
                <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                  Fin abonement
                </td>
                <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                  Status
                </td>
              </tr>
            </thead>
            <tbody>
              {allAbonements
                .filter((a) => a.client === userConnected._id)
                .map((a, i) => (
                  <tr key={i}>
                    <td className="p-4 border border-black/30">
                      {allEquipement.find((e) => e._id === a.equipement)?.nom}
                    </td>
                    <td className="p-4 border border-black/30">{a?.nombre}</td>
                    <td className="p-4 border border-black/30">
                      {formatDate(a.retoure)}
                    </td>
                    <td className="p-4 border border-black/30">
                      {new Date(a.retoure) > new Date() ? (
                        <span className="text-purple-500">En cours . . .</span>
                      ) : (
                        <span className="text-red-500">
                          En retard{" "}
                          <i className="mdi text-red-500 mdi-close-circle"></i>{" "}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <div className="flex w-full items-center flex-col justify-center border shadow-md p-4 bg-white">
            <img src={img} style={{ translate: "0 -0.3rem" }} alt="" />
            <span className="text-red-500 mt-2">
              Vous avez aucun abonement en cours
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default AbonementClient;
