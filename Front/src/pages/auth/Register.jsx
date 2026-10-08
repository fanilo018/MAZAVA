import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import shoot from "../../assets/images/5219922.png";
import "react-toastify/dist/ReactToastify.css";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import axios from "../../api/axios";

const REGISTER_URL = "/demandes";

function Register() {
  const navigate = useNavigate();
  const [confPwd, setconfPwd] = useState("");
  const [datas, setdatas] = useState({
    nom: "",
    prenom: "",
    cin: "",
    adresse: "",
    tel: "",
    pwd: "",
  });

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

  //   FORM -------------------------------------
  const reset = () => {
    setdatas({
      nom: "",
      prenom: "",
      cin: "",
      adresse: "",
      tel: "",
      pwd: "",
    });
    setconfPwd("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setdatas((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !datas.nom ||
      !datas.prenom ||
      !datas.cin ||
      !datas.tel ||
      !datas.pwd ||
      !datas.adresse ||
      !confPwd
    ) {
      notifError("Veuiller completer tous les champs");
      console.log("🚀 ~ handleSubmit ~ donnees:", datas);
      return;
    } else if (datas.pwd !== confPwd) {
      notifError("Veuiller verifier votre mot de passe");
      return;
    } else {
      console.log("🚀 ~ handleSubmit ~ donnees:", datas);
      await axios
        .post(REGISTER_URL, datas, {
          headers: { "Content-Type": "application/json" },
          withCredentials: false,
        })
        .then((response) => {
          console.log("🚀 ~ .then ~ response.data:", response.data);
          const form = e.target;
          form.reset();
          reset();
          notifSuccess(
            "Votre demande est envoyer, veuiller attendre que c'est valider"
          );
        })
        .catch((err) => {
          console.log("🚀 ~ handleSubmit ~ err:", err);
          notifError("Le serveur ne répond pas");
          return {};
        });
    }
  };

  return (
    <div className="h-[100dvh] auth overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100 p-8 flex items-center justify-center bg-[#f3f3f3]">
      <div
        className="bg-white w-fit m-auto relative overflow-hidden shadow-lg h-fit p-10 pt-6 rounded-md border"
        style={{ minWidth: "300px", width: "400px" }}
      >
        <div
          className="bg-[#f3f3f3] border-2 border-[#3BAEF4] absolute -top-10 -left-4 w-[270px] h-[220px]"
          style={{ borderRadius: "0 0 100% 0" }}
        ></div>
        <div className="flex flex-col" style={{ translate: "-16px 0" }}>
          <img src={shoot} width={60} cover alt="" />
          <h1 className="font-extrabold text-[#3BAEF4]">M A Z A V A</h1>
        </div>
        <h1 className="text-3xl mb-8 mt-12 text-center">S'inscrire</h1>
        <form
          name="form"
          onSubmit={handleSubmit}
          className="flex m-auto flex-col gap-8"
        >
          <Input
            onChange={handleChange}
            placeholder={"Nom"}
            name={"nom"}
            type={"text"}
          />
          <Input
            onChange={handleChange}
            placeholder={"Prénom"}
            name={"prenom"}
            type={"text"}
          />
          <Input
            onChange={handleChange}
            placeholder={"C.I.N"}
            name={"cin"}
            type={"number"}
          />
          <Input
            onChange={handleChange}
            placeholder={"Adresse"}
            name={"adresse"}
            type={"text"}
          />
          <Input
            onChange={handleChange}
            placeholder={"Téléphone"}
            name={"tel"}
            type={"number"}
          />
          <Input
            onChange={handleChange}
            placeholder={"Mot de passe"}
            name={"pwd"}
            type={"password"}
          />
          <Input
            onChange={(e) => setconfPwd(e.target.value)}
            placeholder={"Confirmation mot de passe"}
            name={"confPwd"}
            type={"password"}
          />
          <div className="flex justify-end gap-8">
            <Button
              value={"Annuler"}
              type={"reset"}
              onClick={reset}
              background={"#FECD1A"}
              textColor={"#141063"}
            />
            <Button
              value={"S ' inscrire"}
              type={"submit"}
              background={"#141063"}
              textColor={"white"}
            />
          </div>
          <small className="mt-2 border w-fit py-1 px-4 rounded-full text-[#141063] hover:bg-slate-100 transition-all">
            <Link to={"/"}>
              <i className="mdi mdi-login text-[#141063]"></i> Se connecter
            </Link>
          </small>
        </form>
      </div>
    </div>
  );
}

export default Register;
