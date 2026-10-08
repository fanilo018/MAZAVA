import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CardAdmin from "../../components/admin/cardAdmin";
import axios from "../../api/axios";
import img1 from "../../assets/images/abonement.jpg";
import img2 from "../../assets/images/commande.jpg";
import img3 from "../../assets/images/archive-storage.png";

function DashboardClient() {
  const navigate = useNavigate();
  const [commandes, setcommandes] = useState([]);
  const [equipements, setequipements] = useState([]);
  const [allHist, setAllHist] = useState([]);
  const [allAbonements, setallAbonements] = useState([]);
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
    } else {
      navigate("/");
    }
  }, []);
  useEffect(() => {
    if (userConnected._id) {
      axios.get("/historique").then((res) => {
        const filteredData = res.data.filter(
          (item) => item.client === userConnected._id
        );
        setAllHist(filteredData);
      });
    }
  }, [userConnected._id]);
  useEffect(() => {
    axios
      .get("/commande/" + userConnected._id)
      .then((res) => {
        const filteredCommandes = res.data.filter(
          (item) => item.statut === "En attente"
        );
        setcommandes(filteredCommandes);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
    axios
      .get("/abonement")
      .then((res) => {
        setallAbonements(res.data);
        console.log("🚀");
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, [userConnected._id]);
  useEffect(() => {
    const fetchEquipements = async () => {
      try {
        const res = await axios.get("/equipement");
        // const data = res.data;
        setequipements(res.data.length);
      } catch (error) {
        console.error("Erreur lors de la récupération des équipements", error);
      }
    };
    fetchEquipements();
  }, []);
  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Dashboard</h1>
        {/* {userConnected._id} */}
      </div>
      <div className="flex h-[65dvh] px-8 justify-between gap-5">
        <div className="bg-white shadow-md max-w-[30%] flex gap-5 flex-col justify-center items-center flex-auto p-6 border rounded-md">
          <div className="flex">
            <h1 className="text-[#141063]">Abonements en cours</h1>
          </div>
          <h1
            className={`shadow-sm border text-3xl font-bold text-orange-500 bg-orange-100 text-center w-[50%] py-12 rounded-lg`}
          >
            {allAbonements.filter((a) => a.client === userConnected._id)
              .length > 0
              ? allAbonements.filter((a) => a.client === userConnected._id)
                  .length
              : "00"}
          </h1>
          <div className="flex-1 mt-4 bg-red-300 w-full h-60 rounded-lg shadow-md border overflow-hidden">
            <img src={img1} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
        <div className="bg-white shadow-md max-w-[30%] flex gap-5 flex-col justify-center items-center flex-auto p-6 border rounded-md">
          <div className="flex">
            <h1 className="text-[#141063]">Commandes en cours</h1>
          </div>
          <h1
            className={`shadow-sm border text-3xl font-bold text-blue-500 bg-blue-100 text-center w-[50%] py-12 rounded-lg`}
          >
            {commandes.length > 0 ? commandes.length : "00"}
          </h1>
          <div className="flex-1 mt-4 bg-red-300 w-full h-60 rounded-lg shadow-md border overflow-hidden">
            <img src={img2} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
        <div className="bg-white shadow-md max-w-[30%] flex gap-5 flex-col justify-center items-center flex-auto p-6 border rounded-md">
          <div className="flex">
            <h1 className="text-[#141063]">Historiques</h1>
          </div>
          <h1
            className={`shadow-sm border text-3xl font-bold text-[#F7D438] bg-yellow-100 text-center w-[50%] py-12 rounded-lg`}
          >
            {allHist.length > 0 ? allHist.length : "00"}
          </h1>
          <div className="flex-1 mt-4 bg-red-300 w-full h-60 rounded-lg shadow-md border overflow-hidden">
            <img src={img3} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardClient;
