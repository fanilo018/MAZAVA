import React, { useEffect, useState } from "react";
import img from "../../assets/images/icons8_refuse_50px.png";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

function Historique() {
  const navigate = useNavigate();
  const [allHist, setAllHist] = useState([]);
  const [allEquip, setAllEquip] = useState([]);
  const [allUser, setAllUser] = useState([]);
  const [userConnected, setUserConnected] = useState({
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
      setUserConnected(verification.user);
    } else {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    if (userConnected._id) {
      axios.get("/historique").then((res) => {
        const filteredData = res.data.filter(
          (item) => item.client === userConnected._id
        );
        setAllHist(filteredData);
      });
    }

    axios.get("/users").then((res) => {
      setAllUser(res.data);
      console.log("🚀 ~ axios.get ~ res.data:", res.data);
    });

    axios.get("/equipement").then((res) => {
      setAllEquip(res.data);
    });
  }, [userConnected._id]);

  function formatDate(dateString) {
    const date = new Date(dateString);
    const options = {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    };
    return new Intl.DateTimeFormat("fr-FR", options).format(date);
  }

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Historiques</h1>
      </div>
      <div>
        {allHist.length === 0 ? (
          <div className="flex items-center flex-col justify-center border shadow-md p-4 bg-white">
            <img src={img} style={{ translate: "0 -0.3rem" }} alt="" />
            <span className="text-red-500 mt-2">
              Vous avez aucun historique
            </span>
          </div>
        ) : (
          <div className="flex items-center flex-col justify-center border shadow-md p-4 bg-white">
            <table className="w-full bg-white">
              <thead>
                <tr>
                  <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                    Action
                  </td>
                  <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                    Equipement
                  </td>
                  <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                    Date
                  </td>
                  <td className="p-4 border border-black/30 font-bold text-[#141063] ">
                    Statut
                  </td>
                </tr>
              </thead>
              <tbody>
                {allHist.map((h, i) => (
                  <tr key={i}>
                    <td className="p-4 border border-black/30">
                      <span>{h.action}</span>
                    </td>
                    <td className="p-4 border border-black/30">
                      <span>
                        {allEquip.find((e) => e._id === h.equipement)?.nom} ({" "}
                        {h?.nombre} )
                      </span>
                    </td>
                    <td className="p-4 border border-black/30">
                      <span> {formatDate(h.date)} </span>
                    </td>
                    <td className="p-4 border border-black/30">
                      {h.statut === "Livrée" ? (
                        <span className="text-green-500">{h.statut}</span>
                      ) : (
                        <span className="text-red-500">{h.statut}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Historique;
