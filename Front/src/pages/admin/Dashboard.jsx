import React, { useEffect, useState } from "react";
import CardAdmin from "../../components/admin/cardAdmin";
import Input from "../../components/utils/input";
import { ResponsivePie } from "@nivo/pie";
import axios from "../../api/axios";

function Dashboard() {
  const [nbrDemande, setNbrDemande] = useState(0);
  const [nbrUsers, setNbrUsers] = useState(0);
  const [nbrEquip, setNbrEquip] = useState(0);
  const [nbrAb, setNbrAb] = useState(0);
  const [state, setstate] = useState(false);
  const [allEquip, setallEquip] = useState([]);
  const [allData, setallData] = useState([]);
  const [commandes, setcommandes] = useState([]);
  const [equipements, setequipements] = useState([]);
  const [abonements, setabonements] = useState([]);
  const [totalStockage, setTotalStockage] = useState(0);
  const [totalAb, setTotalAb] = useState(0);

  useEffect(() => {
    axios.get("/demandes").then((res) => {
      setNbrDemande(res.data.length);
    });
    axios.get("/commande").then((res) => {
      setcommandes(res.data);
    });
    axios.get("/users").then((res) => {
      setNbrUsers(res.data.length);
    });

    fetchData();
  }, []);
  useEffect(() => {
    axios
      .get("/equipement")
      .then((res) => {
        setallData(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, [state]);
  useEffect(() => {
    const fetchEquipements = async () => {
      try {
        const res = await axios.get("/equipement");
        const data = res.data;
        setequipements(data);
        console.log("🚀 ~ fetchEquipements ~ xxx:", data);
        const total = data.reduce(
          (acc, curr) => acc + Number(curr.stockages || 0),
          0
        );
        setTotalStockage(total);
        console.log("🚀 ~ fetchEquipements ~ total:", total);
      } catch (error) {
        console.error("Erreur lors de la récupération des équipements", error);
      }
    };
    fetchEquipements();
  }, []);
  useEffect(() => {
    const fetchAbonement = async () => {
      try {
        const res = await axios.get("/abonement");
        const data = res.data;
        setabonements(data);
        console.log("🚀 ~ fetchAbonement ~ data:", data);
        const total = data.reduce((acc, curr) => acc + (curr.nombre || 0), 0);
        setTotalAb(total);
        console.log("🚀 ~ fetchAbonement ~ total:", total);
      } catch (error) {
        console.error("Erreur lors de la récupération des équipements", error);
      }
    };
    fetchAbonement();
  }, []);
  async function fetchData() {
    try {
      const res1 = await axios.get("/equipement");
      const res2 = await axios.get("/abonement");

      let v = 0;

      res2.data.forEach((element) => {
        v += parseInt(element.nombre);
      });

      console.log("🚀 ~ res2.data.forEach ~ v:", v);

      setallEquip(res1.data);

      res1.data.forEach((element) => {
        v += parseInt(element.stockages);
      });

      setNbrEquip(v);
    } catch (error) {
      console.error("Erreur lors de la récupération des données:", error);
    }
  }

  const data = [
    {
      id: "Abonnées",
      label: "Abonnées",
      value: totalAb,
    },
    {
      id: "En stock",
      label: "En stock",
      value: totalStockage,
    },
    {
      id: "Totals",
      label: "Totals",
      value: nbrEquip,
    },
  ];

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Dashboard</h1>
      </div>
      <div className="flex gap-5">
        <CardAdmin
          label={"Equipements"}
          icon={"mdi-quadcopter"}
          value={nbrEquip}
          color={"text-blue-500"}
          bg={"bg-blue-100"}
        />
        <CardAdmin
          label={"Commandes"}
          icon={"mdi-briefcase-download"}
          value={commandes.length}
          color={"text-orange-500"}
          bg={"bg-orange-100"}
        />
        <CardAdmin
          label={"Utilisateurs"}
          icon={"mdi-account-multiple"}
          value={nbrUsers}
          color={"text-green-500"}
          bg={"bg-green-100"}
        />
        <CardAdmin
          label={"Demandes"}
          icon={"mdi-account-plus"}
          value={nbrDemande}
          color={"text-red-500"}
          bg={"bg-red-100"}
        />
      </div>

      <div className="flex gap-5 mt-6">
        <div className="bg-white shadow-md w-[36rem] p-6 border relative h-[32rem] rounded-md">
          <h1 className="text-[#141063]">Etats des équipements</h1>
          <ResponsivePie
            data={data}
            margin={{ top: 50, right: 50, bottom: 110, left: 50 }}
            innerRadius={0.5}
            padAngle={2}
            cornerRadius={5}
            activeOuterRadiusOffset={10}
            borderWidth={1}
            borderColor={{
              from: "color",
              modifiers: [["darker", 0.3]],
            }}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#333333"
            arcLinkLabelsThickness={3}
            arcLinkLabelsColor={{ from: "color" }}
            arcLabelsSkipAngle={10}
            arcLabelsTextColor={{
              from: "color",
              modifiers: [["darker", 2]],
            }}
            legends={[
              {
                anchor: "bottom",
                direction: "row",
                justify: false,
                translateX: 30,
                translateY: 56,
                itemsSpacing: 0,
                itemWidth: 150,
                itemHeight: 18,
                toggleSerie: true,
                itemTextColor: "#999",
                itemDirection: "left-to-right",
                itemOpacity: 1,
                symbolSize: 18,
                symbolShape: "circle",
                effects: [
                  {
                    on: "hover",
                    style: {
                      itemTextColor: "#000",
                    },
                  },
                ],
              },
            ]}
          />
        </div>
        <div className="bg-white shadow-md flex flex-col gap-6 flex-auto p-6 border rounded-md">
          {/* <h1 className="text-[#141063]">Chart</h1> */}
          {equipements.length > 0 && (
            <div className="bg-green-100 p-4 flex-1 rounded-md">
              <div className="flex justify-between">
                <b>Equipements : </b>
                {/* <span>{nbrEquip}</span> */}
              </div>
              <div className="ml-4 mt-2 mb-4 border-l-4 border-green-500 pl-4">
                {equipements.map((e, i) => (
                  <div key={i} className="flex justify-between">
                    <small>{e.nom}</small>
                    <small>{e.stockages}</small>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="bg-orange-100 p-4 flex-1 rounded-md">
            <div className="flex justify-between">
              <b>Abonements : </b>
              <span>{abonements.length}</span>
            </div>
            <div className="ml-4 mt-2 mb-4 border-l-4 border-orange-500 pl-4">
              {abonements.map((abonnement, i) => (
                <div key={i} className="flex justify-between">
                  <small>
                    {equipements
                      .filter(
                        (equipement) => equipement._id === abonnement.equipement
                      )
                      .map((equipement) => equipement.nom)}
                  </small>
                  <small>{abonnement.nombre}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-red-100 p-4 flex-1 rounded-md">
            <div className="flex justify-between">
              <b>Commandes : </b>
              <span>{commandes.length}</span>
            </div>
            <div className="ml-4 mt-2 mb-4 border-l-4 border-red-500 pl-4">
              {commandes.map((c, i) => (
                <div key={i} className="flex justify-between">
                  <small>
                    {equipements
                      .filter((equipement) => equipement._id === c.equipement)
                      .map((equipement) => equipement.nom)}
                  </small>
                  <small>{c.nombre}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
