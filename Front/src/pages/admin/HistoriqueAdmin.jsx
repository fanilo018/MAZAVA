import React, { useEffect, useState } from "react";
import img from "../../assets/images/icons8_refuse_50px.png";
import imgDelete from "../../assets/images/deleting.webp";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

function HistoriqueAdmin() {
  const navigate = useNavigate();
  const [allHist, setAllHist] = useState([]);
  const [allEquip, setAllEquip] = useState([]);
  const [allUser, setAllUser] = useState([]);
  const [isDelete, setisDelete] = useState(false);
  const [filteredHist, setFilteredHist] = useState([]);
  const [state, setstate] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios.get("/historique").then((res) => {
      setAllHist(res.data);
    });

    axios.get("/users").then((res) => {
      setAllUser(res.data);
      console.log("🚀 ~ axios.get ~ res.data:", res.data);
    });

    axios.get("/equipement").then((res) => {
      setAllEquip(res.data);
    });
  }, [state]);

  const notifError = (err) => {
    toast.error(err, {
      position: "bottom-right",
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  const notifSuccess = (notif) => {
    toast.success(notif, {
      position: "bottom-right",
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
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
  const clearHistory = () => {
    axios
      .delete("/historique")
      .then((res) => {
        setstate(!state);
        notifSuccess(res.data.message);
        setisDelete(false);
      })
      .catch((err) => {
        setstate(!state);
        notifError("Il y a une erreur");
        setisDelete(false);
        console.log("🚀 ~ clearHistory ~ err:", err);
      });
  };
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setstate(!state);
    } else {
      const lowerQuery = query.toLowerCase();
      const filteredData = allHist.filter((h) => {
        const client = allUser.find((u) => u._id === h.client);
        return (
          client &&
          (client.nom.toLowerCase().includes(lowerQuery) ||
            client.prenom.toLowerCase().includes(lowerQuery) ||
            client.telephone.includes(lowerQuery))
        );
      });
      setAllHist(filteredData);
    }
  };

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Historiques</h1>
        <div className="flex items-center justify-between py-4 gap-10">
          <Input
            placeholder={"Recherche . . ."}
            width={"400px"}
            onChange={(e) => handleSearch(e.target.value)}
            type={"text"}
          />
          <Button
            onClick={() => setisDelete(true)}
            value={"Vider l'historique"}
            background={"#ef4444"}
            textColor={"white"}
          />
        </div>
      </div>

      {isDelete && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
          <div className="bg-white w-96 relative p-8">
            <i
              className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
              onClick={() => setisDelete(false)}
            ></i>
            <h1 className="text-center">
              L'historique sera supprimer definitivement ?
            </h1>
            <hr className="my-8" />
            <img src={imgDelete} alt="" />
            <div className="flex mt-4 gap-8 justify-end">
              <Button
                onClick={() => setisDelete(false)}
                value={"Non"}
                background={"#ef4444"}
                textColor={"white"}
              />
              <Button
                onClick={clearHistory}
                value={"Oui"}
                background={"#0075ff"}
                textColor={"white"}
              />
            </div>
          </div>
        </div>
      )}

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
                    Client
                  </td>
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
                      <span>
                        {allUser.find((u) => u._id === h.client)?.nom}
                      </span>
                      <br />
                      <span>
                        {allUser.find((u) => u._id === h.client)?.prenom}
                      </span>
                      <br />
                      <span>
                        {allUser.find((u) => u._id === h.client)?.telephone}
                      </span>
                    </td>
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

export default HistoriqueAdmin;
