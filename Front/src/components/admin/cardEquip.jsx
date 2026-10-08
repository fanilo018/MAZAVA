/* eslint-disable react-hooks/rules-of-hooks */
import React, { useEffect, useState } from "react";
import Button from "../utils/button";
import Input from "../utils/input";
import styles from "../utils/utils.module.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../api/axios";

function cardEquip({ data, onDeleteSuccess }) {
  const [isUpdate, setIsUpdate] = useState(false);
  const [state, setstate] = useState(false);
  const [allAbonement, setallAbonement] = useState([]);
  const [allCommande, setallCommande] = useState([]);
  const [isLocation, setIsLocation] = useState(false);
  const [datas, setdatas] = useState({
    nom: "",
    detail: "",
    type: "",
    delais: 0,
    stockages: 0,
  });
  useEffect(() => {
    setdatas(data);
  }, [data]);
  useEffect(() => {
    axios.get("/abonement").then((res) => {
      setallAbonement(res.data);
    });
    axios.get("/commande").then((res) => {
      setallCommande(res.data);
    });
  }, []);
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
  const supprimer = () => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Vous etes sur ?")) {
      axios
        .delete("/equipement/" + datas._id)
        .then((res) => {
          console.log("🚀 ~ .then ~ res:", res);
          notifSuccess("Suppression avec succès");
          setstate(!state);
          onDeleteSuccess();
        })
        .catch((err) => {
          console.log("🚀 ~ create ~ err:", err);
          notifError("Il y a une erreur lors de la suppression");
          setstate(!state);
        });
    }
  };
  const modifier = () => {
    setIsUpdate(true);
  };
  const update = (e) => {
    e.preventDefault();
    if (!datas.type || !datas.detail || !datas.nom || !datas.type) {
      notifError("Veiller completer tous les champs");
    } else {
      if (datas.type === "service") {
        // ! UPDATE SERVICE
        console.log(datas);
        axios
          .put("/equipement/" + datas._id, datas)
          .then((res) => {
            console.log("🚀 ~ .then ~ res:", res);
            setIsUpdate(false);
            notifSuccess("Modification avec succès");
            setstate(!state);
            onDeleteSuccess();
          })
          .catch((err) => {
            console.log("🚀 ~ create ~ err:", err);
            setIsUpdate(false);
            notifError("Il y a une erreur lors de la modification");
            setstate(!state);
          });
      } else if (datas.type === "location") {
        if (!datas.delais || !datas.stockages) {
          notifError("Veiller completer tous les champs");
        } else {
          // ! UPDATE LOCATION
          console.log(datas);
          axios
            .put("/equipement/" + datas._id, datas)
            .then((res) => {
              console.log("🚀 ~ .then ~ res:", res);
              setIsUpdate(false);
              notifSuccess("Modification avec succès");
              setstate(!state);
            })
            .catch((err) => {
              console.log("🚀 ~ create ~ err:", err);
              setIsUpdate(false);
              notifError("Il y a une erreur lors de la modification");
              setstate(!state);
            });
          // ! dinamic after update
        }
      }
    }
  };
  return (
    <div className="bg-white flex flex-col gap-2 w-96 border p-4">
      <div className="flex flex-col border-b pb-2 justify-between">
        <b> {datas?.nom} </b>
        {/* <span className="font-bold">Lampes portables</span> */}
        <small> {datas?.detail} </small>
        {/* <small> Lampy mlay be afaka entina mandende </small> */}
      </div>
      <div className="flex justify-between">
        <span>Prix / jours</span>
        <h1> {datas?.prix} Ar </h1>
      </div>
      <div className="flex justify-between">
        <span>Delais</span>
        <h1> {datas?.delais} jrs </h1>
        {/* <h1> 3 jrs </h1> */}
      </div>
      <div className="flex justify-between">
        <span>Stockages</span>
        <h1> {datas?.stockages} </h1>
        {/* <h1> 36 </h1> */}
      </div>
      {
        //TODO livrer
      }
      <hr />
      <div className="flex justify-between">
        <span>Livrer</span>
        <h1>
          {(() => {
            const abonnement = allAbonement.find(
              (e) => e.equipement === datas?._id
            );
            return abonnement ? abonnement.nombre : "00";
          })()}
        </h1>
      </div>
      <div className="flex justify-between">
        <span>Commandes</span>
        <h1>
          {(() => {
            const commande = allCommande.find(
              (e) => e.equipement === datas?._id
            );
            return commande ? commande.nombre : "00";
          })()}
        </h1>
        {/* <h1>xxx</h1> */}
      </div>
      <div className="flex mt-6 items-baseline gap-3">
        <Button
          value={"Supprimer"}
          width={"100%"}
          onClick={supprimer}
          background={"#ff5a5a"}
          textColor={"white"}
        />
        <Button
          value={"Modifier"}
          width={"100%"}
          onClick={modifier}
          background={"#0099ff"}
          textColor={"white"}
        />
      </div>
      {/* // ! Modal UPDATE */}
      {isUpdate && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
          <div className="bg-white w-96 relative p-8">
            <i
              className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
              onClick={() => setIsUpdate(false)}
            ></i>
            <form onSubmit={update} className="flex flex-col gap-4">
              <h1 className="text-center">Informations</h1>
              <div className="flex flex-col">
                <span>Nom</span>
                <Input
                  name={"nom"}
                  onChange={handleChange}
                  type={"text"}
                  value={datas?.nom}
                />
              </div>
              <div className="flex flex-col">
                <span>Details</span>
                <textarea
                  onChange={handleChange}
                  name="detail"
                  className={styles.input}
                  id="detail"
                  rows="5"
                  defaultValue={datas?.detail}
                ></textarea>
              </div>
              <div className="flex flex-col">
                <span>Type</span>
                <select
                  name="type"
                  onChange={(e) => {
                    if (e.target.value === "location") {
                      setIsLocation(true);
                    } else {
                      setIsLocation(false);
                    }
                    setdatas((prevState) => ({
                      ...prevState,
                      type: e.target.value,
                    }));
                  }}
                  style={{ cursor: "pointer" }}
                  className={styles.input}
                  id="type"
                >
                  <option value={datas.type}>{datas.type}</option>
                  <option value="location">location</option>
                  <option value="service">service</option>
                </select>
              </div>
              <div className="flex flex-col">
                <span>Prix / jour</span>
                <Input
                  name={"prix"}
                  onChange={handleChange}
                  value={datas?.prix}
                  type={"text"}
                />
              </div>
              {(datas?.type === "location") | isLocation ? (
                <>
                  <div className="flex flex-col">
                    <span>Delais (jrs)</span>
                    <Input
                      name={"delais"}
                      onChange={handleChange}
                      type={"text"}
                      value={datas?.delais}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span>Stockages</span>
                    <Input
                      name={"stockages"}
                      onChange={handleChange}
                      type={"number"}
                      value={datas?.stockages}
                    />
                  </div>
                </>
              ) : null}

              <div className="flex mt-6 items-baseline gap-3">
                <Button
                  onClick={() => setIsUpdate(false)}
                  value={"Annuler"}
                  width={"100%"}
                  background={"#FECD1A"}
                  textColor={"#141063"}
                />
                <Button
                  type={"submit"}
                  value={"Modifier"}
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
  );
}

export default cardEquip;
