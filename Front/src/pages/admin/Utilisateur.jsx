import React, { useEffect, useState } from "react";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../api/axios";

function Utilisateur() {
  const [datas, setDatas] = useState([]);
  const [state, setstate] = useState(false);
  const [isUpdate, setisUpdate] = useState(false);
  const [user, setuser] = useState({
    _id: "",
    nom: "",
    prenom: "",
    cin: "",
    adresse: "",
    telephone: "",
  });
  useEffect(() => {
    axios.get("/users").then((res) => {
      setDatas(res.data);
    });
  }, [state]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setuser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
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
        setstate(!state);
        notifSuccess("Modification avec succès");
      })
      .catch((err) => {
        console.log("🚀 ~ handleUpdate ~ err:", err);
        notifError("Il y a une erreur lors de la modofocation");
      });
  };
  const modifier = (id) => {
    setuser(datas.find((e) => e._id === id));
    setisUpdate(true);
  };
  const suppr = (id) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Vous etes sur de vouloir supprimer cet utilisateur")) {
      axios
        .post("/users/" + id)
        .then((res) => {
          console.log("🚀 ~ .then ~ res:", res);
          notifSuccess("Utilisateurs supprimer");
          setstate(!state);
        })
        .catch((err) => {
          console.log("🚀 ~ suppr ~ err:", err);
          notifError("Il y a une errru lors de la suppression");
          setstate(!state);
        });
    }
  };
  const handleSearch = (event) => {
    const query = event.toLowerCase();
    console.log("🚀 ~ handleSearch ~ query:", query);
    if (query) {
      setDatas(
        datas.filter(
          (e) =>
            e.nom.toLowerCase().includes(query) ||
            e.prenom.toLowerCase().includes(query) ||
            e.cin.toLowerCase().includes(query) ||
            e.telephone.includes(query)
        )
      );
    } else {
      setstate(!state);
    }
  };
  return (
    <div className="px-4 pb-6 h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Utilisateur</h1>
        <div className="flex items-center py-4 gap-10">
          <Input
            placeholder={"Recherche . . ."}
            onChange={(e) => handleSearch(e.target.value)}
            width={"400px"}
            type={"text"}
          />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        {/* //! boucler-na */}
        {datas.map((d) => (
          <div className="bg-white shadow-sm p-6 pt-4 border w-[18.35rem]">
            <small className="text-[#3BAEF4]"># {d._id.slice(-5)}</small>
            <hr className="mt-2 mb-4" />
            <div className="flex items-baseline mt-2 gap-3">
              <i className="text-xl mdi mdi-account"></i>
              <span className="uppercase">{d.nom}</span>
            </div>
            <div className="flex items-baseline mt-2 gap-3">
              <i className="text-xl mdi mdi-account-plus"></i>
              <span className="capitalize">{d.prenom}</span>
            </div>
            <div className="flex items-baseline mt-2 gap-3">
              <i className="text-xl mdi mdi-credit-card"></i>
              <span>{d.cin}</span>
            </div>
            <div className="flex items-baseline mt-2 gap-3">
              <i className="text-xl mdi mdi-map-marker"></i>
              <span>{d.adresse}</span>
            </div>
            <div className="flex items-baseline mt-2 gap-3">
              <i className="text-xl mdi mdi-phone"></i>
              <span>{d.telephone}</span>
            </div>
            <div className="flex mt-6 items-baseline gap-3">
              <Button
                onClick={() => suppr(d._id)}
                value={"Supprimer"}
                width={"100%"}
                background={"#FECD1A"}
                textColor={"#141063"}
              />
              <Button
                onClick={() => modifier(d._id)}
                value={"Modifié"}
                width={"100%"}
                background={"#141063"}
                textColor={"white"}
              />
            </div>
          </div>
        ))}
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
                  value={user.nom}
                  name={"nom"}
                  type={"text"}
                />
              </div>
              <div className="flex flex-col mt-4">
                <span>Prénom</span>
                <Input
                  onChange={handleChange}
                  value={user.prenom}
                  name={"prenom"}
                  type={"text"}
                />
              </div>
              <div className="flex flex-col mt-4">
                <span>CIN</span>
                <Input
                  onChange={handleChange}
                  value={user.cin}
                  name={"cin"}
                  type={"number"}
                />
              </div>
              <div className="flex flex-col mt-4">
                <span>Adresse</span>
                <Input
                  onChange={handleChange}
                  value={user.adresse}
                  name={"adresse"}
                  type={"text"}
                />
              </div>
              <div className="flex flex-col mt-4">
                <span>Telephone</span>
                <Input
                  onChange={handleChange}
                  value={user.telephone}
                  name={"tel"}
                  type={"number"}
                />
              </div>
              <div className="flex mt-6 items-baseline gap-3">
                {/* <Button
                  onClick={() => setisUpdate(false)}
                  value={"Annuler"}
                  width={"100%"}
                  background={"#FECD1A"}
                  textColor={"#141063"}
                /> */}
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
    </div>
  );
}

export default Utilisateur;
