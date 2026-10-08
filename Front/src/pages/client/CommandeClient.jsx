import React, { useEffect, useState } from "react";
import img from "../../assets/images/icons8_refuse_50px.png";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import axios from "../../api/axios";
import styles from "../../components/utils/utils.module.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function CommandeClient() {
  const navigate = useNavigate();
  const [allData, setallData] = useState([]);
  const [state, setstate] = useState(false);
  const [isCmd, setIsCmd] = useState(false);
  const [commandes, setcommandes] = useState([]);
  const [selectedEquip, setselectedEquip] = useState();
  const [datas, setdatas] = useState({
    client: "",
    nombreCmd: "",
    equipement: "",
    dateCmd: "",
  });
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
  useEffect(() => {
    const verification = JSON.parse(sessionStorage.getItem("auth"));
    if (verification) {
      setuserConnected(verification.user);
    } else {
      navigate("/");
    }
  }, []);
  useEffect(() => {
    axios
      .get("/equipement")
      .then((res) => {
        console.log("🚀 ~ .then ~ res:", res);
        setallData(res.data.filter((d) => d.type === "location"));
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, [state]);
  useEffect(() => {
    axios
      .get("/commande/" + userConnected._id)
      .then((res) => {
        setcommandes(res.data);
        console.log("🚀 ~ .then ~ res.data:", res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ useEffect ~ err:", err);
      });
  }, [state, userConnected._id, allData]);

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
  const handleChange = (e) => {
    const { name, value } = e.target;
    setdatas((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const create = (e) => {
    e.preventDefault();

    // Vérification de la différence de dates
    const today = new Date(); // Date actuelle
    const dateCmd = new Date(datas.dateCmd); // Date de la commande
    const timeDiff = dateCmd.getTime() - today.getTime(); // Différence en millisecondes
    const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)); // Convertir en jours

    // Vérification des champs vides
    if (
      !datas.client ||
      !datas.dateCmd ||
      !datas.equipement ||
      !datas.nombreCmd
    ) {
      notifError("Veuillez compléter tous les champs");
    }
    // Vérification si la dateCmd est dans moins de 10 jours
    else if (dayDiff > 10) {
      notifError(
        "La commande doit être faite dans un délai de 10 jours maximum"
      );
    }
    // Si tout est bon
    else {
      console.log("🚀 ~ create ~ create:", datas);
      // Appel API pour créer la commande
      axios
        .post("/commande", datas)
        .then((res) => {
          console.log("🚀 ~ .then ~ res:", res);
          notifSuccess("Commande réussie !");
          setstate(!state);
          setIsCmd(false);
        })
        .catch((err) => {
          setstate(!state);
          setIsCmd(false);
          notifError("Le stock est épuisé !");
          console.log("🚀 ~ create ~ err:", err);
        });
    }
  };

  const findEquip = (id) => {
    console.log("🚀 ~ findEquip ~ id:", id);
    setdatas((prevState) => ({
      ...prevState,
      client: userConnected._id,
      equipement: id,
    }));
    setselectedEquip(allData.find((d) => d._id === id));
  };
  const annulerCmd = (id) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Vous etes sur de vouloir supprimer ce commande ?")) {
      axios
        .delete("/commande/" + id)
        .then(() => {
          setstate(!state);
          notifSuccess("Commande annuler avec succès");
        })
        .catch((err) => {
          console.log("🚀 ~ annulerCmd ~ err:", err);
        });
    }
  };
  const effacerCmd = (id) => {
    axios
      .delete("/commande/effacer/" + id)
      .then(() => {
        setstate(!state);
      })
      .catch((err) => {
        console.log("🚀 ~ annulerCmd ~ err:", err);
      });
  };
  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Commandes </h1>
        {/* <div className="flex items-center justify-between py-4 gap-10">
          <Input
            placeholder={"Recherche . . ."}
            width={"400px"}
            // onChange={(e) => handleSearch(e.target.value)}
            type={"text"}
          />
          <Button
            // onClick={() => setisNew(true)}
            value={"Nouveau +"}
            background={"#141063"}
            textColor={"white"}
          />
        </div> */}
      </div>
      <div className="flex justify-between gap-8">
        <div
          style={{ height: "calc(100dvh - 95px)" }}
          className="flex overflow-hidden relative overflow-y-auto pt-0 overflow-x-hidden items-start scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100 flex-1 flex-wrap gap-4 h-fit justify-center border shadow-md py-4 bg-white "
        >
          <h1 className="mb-4 pt-4 px-4 z-[999] w-full border-b h-11 text-[1rem] sticky bg-white top-0">
            Equipements
          </h1>
          {allData.map((datas, i) => (
            <div
              key={i}
              className="border w-80 flex flex-col bg-white h-fit border-black/30 p-4 gap-2"
            >
              <div className="flex flex-col border-b pb-2 justify-between">
                <b> {datas?.nom} </b>
                <small> {datas?.detail} </small>
              </div>
              <div className="flex justify-between">
                <span>Prix / jours</span>
                <h1> {datas?.prix} Ar </h1>
              </div>
              {datas.type === "location" && (
                <>
                  <div className="flex justify-between">
                    <span>Delais</span>
                    <h1> {datas?.delais} jrs </h1>
                  </div>
                  <div className="flex mb-2 justify-between">
                    {datas?.stockages === 0 ? (
                      <>
                        <span className="text-red-500">Stockages</span>
                        <h1 className="text-red-500"> {datas?.stockages} </h1>
                      </>
                    ) : (
                      <>
                        <span className="text-blue-500">Stockages</span>
                        <h1 className="text-blue-500"> {datas?.stockages} </h1>
                      </>
                    )}
                  </div>
                </>
              )}
              <Button
                onClick={() => {
                  setIsCmd(true);
                  findEquip(datas._id);
                }}
                value={"Commander"}
                width={"100%"}
                background={"#FECD1A"}
                textColor={"#141063"}
              />
            </div>
          ))}
        </div>
        <div
          style={{ height: "calc(100dvh - 95px)" }}
          className="flex w-[25rem] overflow-hidden shadow-md overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100 relative p-4 pt-0 bg-white border"
        >
          <div className="flex relative flex-col w-full">
            <h1 className="border-b mb-4 pt-4 z-[999] text-[1rem] sticky bg-white top-0">
              Vos commandes
            </h1>
            {commandes.length > 0 ? (
              commandes.map((d, i) => (
                <div
                  key={i}
                  className="border mb-4 bg-blue-50 relative border-black/30 flex p-2 gap-1 flex-col shadow-sm"
                >
                  <i className="mdi mdi-check-circle text-green-500 absolute right-3 text-2xl"></i>
                  <span>
                    <b>Equipement :</b>{" "}
                    {allData.find((e) => e._id === d.equipement).nom}
                  </span>
                  {allData.find((e) => e._id === d.equipement)?.type ===
                    "location" && (
                    <span>
                      <b>Nombres :</b> {d.nombre}
                    </span>
                  )}
                  <span>{/* <b>Date :</b> {formatDate(d.date)} */}</span>
                  <div className="mt-2">
                    {d.statut === "En attente" ? (
                      <Button
                        onClick={() => annulerCmd(d._id)}
                        value={"Annuler"}
                        background={"#141063"}
                        textColor={"white"}
                      />
                    ) : (
                      <Button
                        onClick={() => effacerCmd(d._id)}
                        value={"Effacer"}
                        background={"#fecd1a"}
                        textColor={"#141063"}
                      />
                    )}
                    {d.statut === "En attente" ? (
                      <div className="absolute bg-red-500 px-2 rounded-full bottom-3 right-3">
                        <small className="text-white flex items-center gap-2">
                          <i className="mdi mdi-creation text-white"></i>
                          {d.statut}
                        </small>
                      </div>
                    ) : (
                      <div className="absolute bg-blue-500 px-2 rounded-full bottom-3 right-3">
                        <small className="text-white flex items-center gap-2">
                          <i className="mdi mdi-creation text-white"></i>
                          {d.statut}
                        </small>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className="flex w-full items-center flex-col justify-center">
                  <img src={img} style={{ translate: "0 -0.3rem" }} alt="" />
                  <span className="text-red-500 mt-2">
                    Vous avez aucun commande
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
        {/* //! MODAL CMD */}

        {isCmd && (
          <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
            <div className="bg-white w-96 relative p-8">
              <i
                className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
                onClick={() => {
                  setIsCmd(false);
                  // resetDatas();
                }}
              ></i>
              <form onSubmit={create} className="flex flex-col gap-4">
                <h1 className="text-center">Informations</h1>
                <span>
                  <b>{selectedEquip.nom}</b>, <b>{selectedEquip.prix}</b>/jrs
                  pendant <b>{selectedEquip.delais}</b> jrs
                </span>
                <div className="flex flex-col">
                  <span>Nombres du commande</span>
                  <Input
                    name={"nombreCmd"}
                    onChange={handleChange}
                    type={"number"}
                  />
                </div>
                <div className="flex flex-col">
                  <span>Date du commande</span>
                  <Input
                    name={"dateCmd"}
                    onChange={handleChange}
                    type={"date"}
                  />
                </div>
                <div className="flex mt-4">
                  <Button
                    type={"submit"}
                    value={"Passer le commande"}
                    width={"100%"}
                    background={"#141063"}
                    textColor={"white"}
                  />
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CommandeClient;
