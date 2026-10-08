import React from "react";
import Button from "../utils/button";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../api/axios";

function CardDemande({ data, id }) {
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
  const reject = (id) => {
    notifError("Compte rejeté");
    axios
      .post("/demandes/refuser/" + id)
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ axios.post ~ err:", err);
      });
    console.log("🚀 ~ reject ~ id:", id);
  };
  const accept = (id) => {
    notifSuccess("Compte accepter");
    axios
      .post("/demandes/valider/" + id)
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log("🚀 ~ axios.post ~ err:", err);
      });
    console.log("🚀 ~ accept ~ id:", id);
  };
  return (
    <div className="bg-white shadow-sm p-6 pt-4 border w-[18.35rem]">
      <h1 className="text-[#3BAEF4]">Informations</h1>
      <hr className="mt-2 mb-4" />
      <div className="flex items-baseline mt-2 gap-3">
        <i className="text-xl mdi mdi-account"></i>
        <span>{data?.nom}</span>
      </div>
      <div className="flex items-baseline mt-2 gap-3">
        <i className="text-xl mdi mdi-account-plus"></i>
        <span>{data?.prenom}</span>
      </div>
      <div className="flex items-baseline mt-2 gap-3">
        <i className="text-xl mdi mdi-credit-card"></i>
        <span>{data?.cin}</span>
      </div>
      <div className="flex items-baseline mt-2 gap-3">
        <i className="text-xl mdi mdi-map-marker"></i>
        <span>{data?.adresse}</span>
      </div>
      <div className="flex items-baseline mt-2 gap-3">
        <i className="text-xl mdi mdi-phone"></i>
        <span>{data?.tel}</span>
      </div>
      <div className="flex mt-6 items-baseline gap-3">
        <Button
          onClick={() => reject(id)}
          value={"Rejeté"}
          width={"100%"}
          background={"#FECD1A"}
          textColor={"#141063"}
        />
        <Button
          onClick={() => accept(id)}
          value={"Accepté"}
          width={"100%"}
          background={"#141063"}
          textColor={"white"}
        />
      </div>
    </div>
  );
}

export default CardDemande;
