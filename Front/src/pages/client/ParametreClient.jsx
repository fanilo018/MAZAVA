import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/utils/button";
import axios from "../../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import img from "../../assets/images/ACCOUNT.width-1300.png";
import img1 from "../../assets/images/differences.jpg";
import Input from "../../components/utils/input";

function ParametreClient() {
  const navigate = useNavigate();
  const [isUpdate, setisUpdate] = useState(false);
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
  const [user, setuser] = useState({
    _id: "",
    nom: "",
    prenom: "",
    cin: "",
    adresse: "",
    telephone: "",
  });

  useEffect(() => {
    const verification = JSON.parse(sessionStorage.getItem("auth"));
    if (verification) {
      setuserConnected(verification.user);
    } else {
      navigate("/");
    }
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
  const handleUpdate = (e) => {
    e.preventDefault();
    console.log(user);
    axios
      .post("/users/modif/" + user._id, user)
      .then((res) => {
        setisUpdate(false);
        // setstate(!state);
        notifSuccess("Modification avec succès");
      })
      .catch((err) => {
        console.log("🚀 ~ handleUpdate ~ err:", err);
        notifError("Il y a une erreur lors de la modofocation");
      });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setuser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const modifier = (id) => {
    setuser(userConnected);
    setisUpdate(true);
  };
  const suppr = () => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Vous etes sur de vouloir supprimer cet utilisateur")) {
      axios
        .post("/users/" + userConnected._id)
        .then((res) => {
          console.log("🚀 ~ .then ~ res:", res);
          notifSuccess("Utilisateurs supprimer");
          setTimeout(() => {
            navigate("/");
          }, 3000);
        })
        .catch((err) => {
          console.log("🚀 ~ suppr ~ err:", err);
          notifError("Il y a une errru lors de la suppression");
        });
    }
  };

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Parametres</h1>
      </div>
      <div className="flex gap-8">
        <div className="bg-white w-full p-4 shadow-sm border">
          <h1 className="pb-1 border-b flex text-[#141063] border-[#141063] items-center gap-2">
            <i className="mdi text-[1.6rem] mdi-account text-[#141063]"></i>
            Compte
          </h1>
          <div className="flex mt-6 flex-col gap-4">
            <span className="text-neutral-600">{userConnected._id}</span>
            <div className="flex gap-2 flex-wrap">
              <span className="text-black">NOM :</span>
              <span className="text-neutral-600">{userConnected.nom}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-black">PRENOM :</span>
              <span className="text-neutral-600">{userConnected.prenom}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-black">CIN :</span>
              <span className="text-neutral-600">{userConnected.cin}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-black">ADRESSE :</span>
              <span className="text-neutral-600">{userConnected.adresse}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-black">TELEPHONE :</span>
              <span className="text-neutral-600">
                {userConnected.telephone}
              </span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <small className="text-black">Membre depuie le</small>
              <small className="text-red-500">{userConnected.createdAt}</small>
            </div>
            <div className="flex gap-2 flex-wrap">
              <small className="text-black">Etat du compte :</small>
              <small className="text-green-500">
                Verifier <i className="mdi text-green-500 mdi-check-circle"></i>
              </small>
            </div>
          </div>
        </div>
        <div className="bg-white w-full p-4 shadow-sm border flex items-center justify-center">
          <div className="flex flex-col gap-3 p-4 items-center">
            <img src={img} alt="" />
            <h1 className="text-center">
              Pour appliquer les modification, il faut se reconnecter
            </h1>
          </div>
        </div>
        <div className="bg-white w-full p-4 shadow-sm border">
          <h1 className="pb-1 border-b flex text-[#141063] border-[#141063] items-center gap-2">
            <i className="mdi text-[1.6rem] text-[#141063] mdi-briefcase-check"></i>{" "}
            Action
          </h1>
          <div className="flex mt-6 gap-4 items-center flex-col">
            {/* <i className="mdi mdi-certificate text-[5rem]"></i> */}
            <Button
              onClick={suppr}
              value={"Supprimer"}
              width={"100%"}
              background={"#FECD1A"}
              textColor={"#141063"}
            />
            <Button
              onClick={modifier}
              value={"Modifier"}
              width={"100%"}
              background={"#141063"}
              textColor={"white"}
            />
            <img src={img1} alt="" />
          </div>
        </div>
      </div>
      {isUpdate && (
        <div
          className="absolute top-0 flex items-center justify-center left-0 w-full h-full bg-black/50"
          style={{ zIndex: 999 }}
        >
          <form
            onSubmit={handleUpdate}
            className="bg-white shadow-sm p-6 pt-4 border w-[22rem]"
          >
            <div className="flex justify-between items-center">
              <small className="text-white font-bold bg-green-500 px-4 rounded-full pt-0.5 pb-0.5">
                M O D I F I C A T I O N
              </small>
              <i
                onClick={() => setisUpdate(false)}
                className="mdi cursor-pointer mdi-close-circle text-red-500 text-2xl"
              ></i>
            </div>
            <hr className="mt-2 mb-4" />
            <div className="flex flex-col mt-4">
              <span>Nom</span>
              <Input
                onChange={handleChange}
                value={userConnected.nom}
                name={"nom"}
                type={"text"}
              />
            </div>
            <div className="flex flex-col mt-4">
              <span>Prénom</span>
              <Input
                onChange={handleChange}
                value={userConnected.prenom}
                name={"prenom"}
                type={"text"}
              />
            </div>
            <div className="flex flex-col mt-4">
              <span>CIN</span>
              <Input
                onChange={handleChange}
                value={userConnected.cin}
                name={"cin"}
                type={"number"}
              />
            </div>
            <div className="flex flex-col mt-4">
              <span>Adresse</span>
              <Input
                onChange={handleChange}
                value={userConnected.adresse}
                name={"adresse"}
                type={"text"}
              />
            </div>
            <div className="flex flex-col mt-4">
              <span>Telephone</span>
              <Input
                onChange={handleChange}
                value={userConnected.telephone}
                name={"tel"}
                type={"number"}
              />
            </div>
            <div className="flex mt-6 items-baseline gap-3">
              <Button
                type={"submit"}
                value={"Enregistré"}
                width={"100%"}
                background={"#141063"}
                textColor={"white"}
              />
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ParametreClient;
