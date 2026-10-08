import React, { useEffect, useState } from "react";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import img from "../../assets/images/icons8_refuse_50px.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../api/axios";

function Commande() {
  const [allCmd, setallCmd] = useState([]);
  const [state, setstate] = useState(false);
  const [allEquipement, setallEquipement] = useState([]);
  const [allClients, setallClients] = useState([]);
  const [datas, setdatas] = useState({
    debut: "",
    fin: "",
  });
  useEffect(() => {
    // console.log(datevana(dayy));
    axios
      .get("/equipement")
      .then((res) => {
        setallEquipement(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
    axios
      .get("/users")
      .then((res) => {
        setallClients(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, [state]);
  useEffect(() => {
    axios.get("/commande").then((res) => {
      setallCmd(res.data);
    });
  }, [state]);
  function formatDate(dateString) {
    const date = new Date(dateString);
    const options = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    const formatter = new Intl.DateTimeFormat("fr-FR", options);
    return formatter.format(date);
  }
  function getDateDifference(date1, date2) {
    const diffTime = Math.abs(date2 - date1);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convertir les millisecondes en jours
  }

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
  const notifSuccess = (text) => {
    toast.success(text, {
      position: "bottom-right",
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  const annuler = (id) => {
    axios
      .delete("/commande/" + id)
      .then((res) => {
        console.log("🚀 ~ valider ~ res:", res);
        setstate(!state);
        notifSuccess("Succès");
      })
      .catch((err) => {
        notifError("Il y a une erreur");
        setstate(!state);
        console.log("🚀 ~ valider ~ err:", err);
      });
    console.log("🚀 ~ annuler ~ id:", id);
  };
  const valider = (id) => {
    console.log("🚀 ~ valider ~ id:", id);
    axios
      .put("/commande/" + id)
      .then((res) => {
        console.log("🚀 ~ valider ~ res:", res);
        notifSuccess("Succès");
        setstate(!state);
      })
      .catch((err) => {
        notifError("Il y a une erreur");
        setstate(!state);
        console.log("🚀 ~ valider ~ err:", err);
      });
  };
  const handleSearch = (event) => {
    const query = event.toLowerCase();
    if (query) {
      const matchingClients = allClients.filter(
        (client) =>
          client.nom.toLowerCase().includes(query) ||
          client.prenom.toLowerCase().includes(query) ||
          client.telephone.includes(query) ||
          client.cin.includes(query)
      );
      const matchingClientIds = matchingClients.map((client) => client._id);
      setallCmd(
        allCmd.filter((abonement) =>
          matchingClientIds.includes(abonement.client)
        )
      );
    } else {
      setstate(!state);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setdatas((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const filtrer = (e) => {
    e.preventDefault();

    const { debut, fin } = datas;

    // Convertir les dates en objets Date pour les comparer
    const debutDate = new Date(debut);
    const finDate = new Date(fin);

    const filteredCmds = allCmd.filter((cmd) => {
      const cmdDate = new Date(cmd.date); // Assurez-vous que cmd.date est une date valide
      return cmdDate >= debutDate && cmdDate <= finDate;
    });

    setallCmd(filteredCmds);
  };

  const resetDate = () => {
    setstate(!state);
  };
  const today = new Date();

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Commande</h1>
        <div className="flex items-center py-4 gap-10">
          <Input
            placeholder={"Recherche . . ."}
            onChange={(e) => handleSearch(e.target.value)}
            width={"400px"}
            type={"text"}
          />
          <div className="flex items-center gap-2">
            <span>Trier par date :</span>
            <form onSubmit={filtrer} className="flex items-center gap-2">
              <Input
                placeholder={"Recherche . . ."}
                onChange={handleChange}
                name={"debut"}
                type={"date"}
              />
              au
              <Input
                placeholder={"Recherche . . ."}
                onChange={handleChange}
                name={"fin"}
                type={"date"}
              />
              <div className="ml-2 flex gap-3">
                <Button
                  value={"Filtrer"}
                  type={"submit"}
                  width={"100px"}
                  background={"#141063"}
                  textColor={"white"}
                />
                <Button
                  value={"Annuler"}
                  width={"100px"}
                  type={"reset"}
                  onClick={resetDate}
                  background={"#141063"}
                  textColor={"white"}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {allCmd.length > 0 ? (
          allCmd.map((a, i) => {
            const client = allClients.find((e) => e._id === a.client);
            const equipement = allEquipement.find(
              (e) => e._id === a.equipement
            );
            const dateCmd = new Date(a.date);

            const isPast = dateCmd < today;
            const isFuture = dateCmd > today;
            const daysDiff = getDateDifference(today, dateCmd);

            return (
              <div key={i} className="border bg-white flex">
                <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                  <div className="flex flex-col">
                    <span>{client?.nom}</span>
                    <span>{client?.prenom}</span>
                    <span>{client?.telephone}</span>
                  </div>
                </div>
                <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                  <small># Location</small>
                  <div>
                    <div>
                      <div>
                        <b>{equipement?.nom} : </b>
                        <span>{a.nombre}</span>
                      </div>
                    </div>
                    <div>
                      <b>Date : </b>
                      <span>{formatDate(a.date)}</span>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                  <div className="flex flex-col">
                    <small># Etats</small>
                    {isFuture && (
                      <>
                        <span className="text-blue-500">En attente</span>
                        <small>
                          Dans {daysDiff} jour{daysDiff > 1 ? "s" : ""}
                        </small>
                      </>
                    )}
                    {isPast && (
                      <>
                        <span className="text-red-500">Déjà passée</span>
                        <small>
                          Il y a {daysDiff} jour{daysDiff > 1 ? "s" : ""}
                        </small>
                      </>
                    )}
                  </div>
                </div>
                <div className="px-4 py-2 w-60">
                  <div className="pt-2 flex gap-4">
                    <Button
                      value={"Annuler"}
                      onClick={() => annuler(a._id)}
                      width={"100%"}
                      background={"#FECD1A"}
                      textColor={"black"}
                    />
                    <Button
                      value={"Valider"}
                      onClick={() => valider(a._id)}
                      width={"100%"}
                      background={"#141063"}
                      textColor={"white"}
                    />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex items-center flex-col justify-center border shadow-md p-4 bg-white">
            <img src={img} style={{ translate: "0 -0.3rem" }} alt="" />
            <span className="text-red-500 mt-2">
              La liste des abonnements est vide
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Commande;
