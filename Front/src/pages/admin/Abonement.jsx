import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import styles from "../../components/utils/utils.module.css";
import axios from "../../api/axios";
import img from "../../assets/images/icons8_refuse_50px.png";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import logo from "../../assets/images/5219922.png";
import paye from "../../assets/images/payer.jpg";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import { AutoComplete } from "primereact/autocomplete";

function Abonement() {
  const [isNew, setisNew] = useState(false);
  const [state, setstate] = useState(false);
  const [isPayed, setisPayed] = useState(false);
  const [isFacture, setisFacture] = useState(false);
  const [clientToFacture, setclientToFacture] = useState();
  const [abonementToFacture, setabonementToFacture] = useState();
  const [equipementToFacture, setequipementToFacture] = useState();
  const [allEquipement, setallEquipement] = useState([]);
  const [allClients, setallClients] = useState([]);
  const [allAbonements, setallAbonements] = useState([]);
  const [filteredCIN, setFilteredCIN] = useState([]);
  const [selectedCIN, setSelectedCIN] = useState(null);
  const [clientInfo, setClientInfo] = useState("");
  const [selectedEquip, setSelectedEquip] = useState("");
  const [endDate, setEndDate] = useState("");
  const [datas, setdatas] = useState({
    cin: "",
    equipement: "",
    nombre: 0,
    retoure: "",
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
      .get("/abonement")
      .then((res) => {
        setallAbonements(res.data);
        console.log("🚀 ~ setallAbonements:", res.data);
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
    if (selectedCIN) {
      const client = allClients.find((client) => client.cin === selectedCIN);
      if (client) {
        setClientInfo(client.nom + " " + client.prenom);
      } else {
        setClientInfo("");
      }
    } else {
      setClientInfo("");
    }
  }, [selectedCIN, allClients]);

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

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const searchCIN = (event) => {
    const query = event.query.toLowerCase();
    const filtered = allClients
      .map((client) => client.cin)
      .filter((cin) => cin.toLowerCase().startsWith(query));
    setFilteredCIN(filtered);
  };

  const resetDatas = () => {
    setdatas({
      cin: "",
      equipement: "",
      nombre: 0,
      retoure: "",
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setdatas((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const save = async (e) => {
    e.preventDefault();
    console.log("🚀 ~ setdatas ~ endDate:", endDate);
    console.log(datas);
    if (!datas.cin || !datas.equipement || !datas.nombre || !datas.retoure) {
      notifError("Veuillez compléter tous les champs");
      return;
    }
    axios
      .post("/abonement", datas)
      .then((res) => {
        console.log("🚀 ~ .then ~ res:", res.data);
        setisNew(false);
        resetDatas();
        setstate(!state);
        notifSuccess("Ajout avec succès");
      })
      .catch((err) => {
        console.log("🚀 ~ save ~ err:", err);
        if (err.response && err.response.status === 409) {
          notifError("Stock insuffisant");
        } else {
          notifError("Il y a une erreur lors de l'ajout");
        }

        setstate(!state);
        setisNew(false);
      });
  };

  const finished = (id, client) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Avant de le terminer, etes vous sur de l'avoir imprimer ?")) {
      setisFacture(false);
      axios
        .delete("/abonement/" + id)
        .then(() => {
          notifSuccess("Abonement terminer !");
          setstate(!state);
        })
        .catch((err) => {
          setstate(!state);
          console.log("🚀 ~ finished ~ err:", err);
          notifError("Il y a un probleme");
        });
    }
  };
  const facture = (abonement) => {
    setisFacture(true);
    setabonementToFacture(abonement);
    setclientToFacture(allClients.find((e) => e._id === abonement.client));
    setequipementToFacture(
      allEquipement.find((e) => e._id === abonement.equipement)
    );
  };
  const selectedEquipment = allEquipement.find((e) => e._id === selectedEquip);
  const delais = selectedEquipment ? selectedEquipment.delais : "N/A";
  useEffect(() => {
    if (selectedEquipment) {
      const today = new Date();
      const delayDays = parseInt(selectedEquipment.delais, 10) || 0;
      const endDate = new Date(today.setDate(today.getDate() + delayDays));
      const formattedDate = endDate.toISOString().split("T")[0];
      setEndDate(formattedDate);
      setdatas((prevState) => ({
        ...prevState,
        retoure: formattedDate,
      }));
    } else {
      setEndDate("");
      setdatas((prevState) => ({
        ...prevState,
        retoure: "",
      }));
    }
  }, [selectedEquipment]);

  function formatDate(dateString) {
    // Créez un objet Date à partir de la chaîne de caractères
    const date = new Date(dateString);

    // Options pour formater la date
    const options = {
      weekday: "long", // Nom complet du jour de la semaine
      day: "numeric", // Jour du mois (numérique)
      month: "long", // Nom complet du mois
      year: "numeric", // Année
    };

    // Utilisez Intl.DateTimeFormat pour formater la date
    const formatter = new Intl.DateTimeFormat("fr-FR", options);
    return formatter.format(date);
  }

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
      setallAbonements(
        allAbonements.filter((abonement) =>
          matchingClientIds.includes(abonement.client)
        )
      );
    } else {
      setstate(!state);
    }
  };
  const handleFiltre = (filtre) => {
    if (filtre === "en_cours") {
      setallAbonements(
        allAbonements.filter((a) => new Date(a.retoure) > new Date())
      );
    } else if (filtre === "en_retard") {
      setallAbonements(
        allAbonements.filter((a) => new Date(a.retoure) < new Date())
      );
    } else {
      setstate(!state);
    }
  };

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="mb-3 font-bold">Abonements</h1>
        <div className="flex items-center justify-between gap-10 py-4">
          <div className="flex gap-5">
            <Input
              placeholder={"Recherche . . ."}
              width={"350px"}
              onChange={(e) => handleSearch(e.target.value)}
              type={"text"}
            />
            <select
              name="filtre"
              onChange={(e) => handleFiltre(e.target.value)}
              style={{ cursor: "pointer", width: "15rem" }}
              className={styles.input}
              id="filtre"
            >
              <option value="">Filtrer les abonements</option>
              <option value="en_cours">Abonements en cours</option>
              <option value="en_retard">Abonements en retard</option>
            </select>
          </div>
          <Button
            onClick={() => setisNew(true)}
            value={"Nouveau +"}
            background={"#141063"}
            textColor={"white"}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {allAbonements.length > 0 ? (
          allAbonements.map((a) => (
            <div className="flex bg-white border lista">
              <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                {/* <small># Clients</small> */}
                <div className="flex flex-col">
                  <span className="uppercase">
                    {allClients.find((e) => e._id === a.client)?.nom}
                  </span>
                  <span className="capitalize">
                    {allClients.find((e) => e._id === a.client)?.prenom}
                  </span>
                  <span>
                    <b>CIN : </b>
                    {allClients.find((e) => e._id === a.client)?.cin}
                  </span>
                  <span>
                    <b>Tel : </b>
                    {allClients.find((e) => e._id === a.client)?.telephone}
                  </span>
                </div>
              </div>
              <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                {/* <small># Commandes</small> */}
                <div>
                  <div>
                    <div className="flex flex-col">
                      <b>Equipement </b>
                      <span>
                        -{" "}
                        {allEquipement.find((e) => e._id === a.equipement)?.nom}{" "}
                        ({a.nombre})
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <b>Fin abonement </b>
                    <span>{formatDate(a.retoure)}</span>
                    {/* <span>{a.retoure}</span> */}
                  </div>
                </div>
              </div>
              <div className="px-4 py-2 flex-1 border-dashed border-[#141063] border-r">
                <small># Etetas</small>
                <div className="">
                  {new Date(a.retoure) > new Date() ? (
                    <span className="text-purple-500">En cours . . .</span>
                  ) : (
                    <span className="text-red-500">
                      En retard{" "}
                      <i className="text-red-500 mdi mdi-close-circle"></i>{" "}
                    </span>
                  )}
                </div>
              </div>
              <div className="px-4 py-2 w-60">
                <div className="flex gap-4 pt-2">
                  <Button
                    onClick={() => facture(a)}
                    value={"Facture"}
                    width={"100%"}
                    background={"#FECD1A"}
                    textColor={"black"}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center p-4 bg-white border shadow-md">
            <img src={img} style={{ translate: "0 -0.3rem" }} alt="" />
            <span className="mt-2 text-red-500">
              La liste des abonement est vide
            </span>
          </div>
        )}
      </div>

      {/* //! MODAL CREATE */}
      {isNew && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
          <div className="relative p-8 bg-white w-96">
            <i
              className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
              onClick={() => {
                setisNew(false);
                resetDatas();
              }}
            ></i>
            <h1 className="text-center">Abonement</h1>
            <hr className="my-4" />
            <form onSubmit={save} className="flex flex-col gap-4">
              <div className="flex flex-col">
                <span>CIN</span>
                <AutoComplete
                  value={selectedCIN}
                  suggestions={filteredCIN}
                  completeMethod={searchCIN}
                  onChange={(e) => {
                    setSelectedCIN(e.value);
                    setdatas((prevState) => ({
                      ...prevState,
                      cin: e.target.value,
                    }));
                  }}
                  placeholder="Entrez le CIN"
                />
              </div>
              <div className="flex flex-col">
                <span>Client</span>
                <input
                  type="text"
                  readOnly
                  value={clientInfo}
                  className={styles.input}
                />
              </div>
              <div className="flex flex-col">
                <span>Equipements</span>
                <select
                  name="equipement"
                  onChange={(e) => {
                    setdatas((prevState) => ({
                      ...prevState,
                      equipement: e.target.value,
                    }));
                    setSelectedEquip(e.target.value);
                    setdatas((prevState) => ({
                      ...prevState,
                      retoure: endDate,
                    }));
                  }}
                  style={{ cursor: "pointer" }}
                  className={styles.input}
                  id="type"
                >
                  <option value="">Equipement</option>
                  {allEquipement.map((e) => (
                    <option key={e._id} value={e._id}>
                      {e.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col">
                <span>Nombres</span>
                <Input
                  onChange={handleChange}
                  name={"nombre"}
                  type={"number"}
                />
              </div>
              <div className="flex flex-col">
                <span>Fin abonement</span>
                <input
                  onChange={handleChange}
                  type="date"
                  name="retoure"
                  value={endDate}
                  className={styles.input}
                />
              </div>
              <div className="mt-4">
                <Button
                  onClick={() => setisNew(true)}
                  value={"Enregistrer"}
                  background={"#141063"}
                  textColor={"white"}
                  type={"submit"}
                  width={"100%"}
                />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* //! MODAL FACTURE */}
      {isFacture && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
          <div className="bg-white w-[60rem] relative p-8">
            <i
              className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
              onClick={() => {
                setisFacture(false);
              }}
            ></i>
            <div id="facture" className="p-8" ref={componentRef}>
              <h1 className="font-mono text-center">Facture</h1>
              <hr className="my-4" />
              <div style={{ fontFamily: "monospace" }}>
                <div className="flex mb-8 items-center gap-[1.5rem] font-medium border-b-2 border-[#FECD1A] pb-1">
                  <img
                    src={logo}
                    alt=""
                    className="object-cover w-10 border-none h-14"
                    style={{ translate: "0 -10px" }}
                  />
                  <h1 className="font-extrabold text-2xl whitespace-pre text-[#141063]">
                    M A Z A V A
                  </h1>
                </div>
                <div className="flex justify-end mb-4">
                  <div className="flex flex-col w-60">
                    <span>Digitall Island</span>
                    <span>ANTANANARIVO</span>
                    <span>Lot 12H05, 67H</span>
                    <span>Andavamamba ANTANANARIVO</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span>
                    Aujourd'hui, le{" "}
                    <b>
                      {new Date().toLocaleDateString("fr-FR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </b>
                  </span>

                  <span>
                    Abonement N° : <b>{abonementToFacture._id}</b>
                  </span>
                </div>
                <table
                  className="mt-4"
                  style={{
                    width: "100%",
                    border: "1px solid black",
                    borderCollapse: "collapse",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ border: "1px solid black" }}>Client</th>
                      <th style={{ border: "1px solid black" }}>Equipement</th>
                      <th style={{ border: "1px solid black" }}>Nombres</th>
                      <th style={{ border: "1px solid black" }}>Net à payer</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        className="flex gap-2 border-none"
                        style={{ padding: "0.5rem" }}
                      >
                        <span className="uppercase">
                          {clientToFacture?.nom}
                        </span>
                        <span className="capitalize">
                          {clientToFacture?.prenom}
                        </span>
                      </td>
                      <td
                        style={{ border: "1px solid black", padding: "0.5rem" }}
                      >
                        {equipementToFacture?.nom}
                      </td>
                      <td
                        style={{ border: "1px solid black", padding: "0.5rem" }}
                      >
                        {abonementToFacture.nombre}
                      </td>
                      <td
                        style={{ border: "1px solid black", padding: "0.5rem" }}
                      >
                        {parseInt(abonementToFacture.nombre) *
                          parseInt(equipementToFacture?.prix)}{" "}
                        Ar
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="flex h-[165px] justify-between mt-4 mb-12">
                  <strong>Signature : </strong>
                  {isPayed && (
                    <img src={paye} width={200} alt="" className="mt-8 mr-16" />
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4">
              {isPayed ? (
                <Button
                  value={"Non payer"}
                  onClick={() => setisPayed(!isPayed)}
                  background={"#e32222"}
                  textColor={"white"}
                />
              ) : (
                <Button
                  value={"Payer"}
                  onClick={() => setisPayed(!isPayed)}
                  background={"#FECD1A"}
                  textColor={"#141063"}
                />
              )}
              {isPayed ? (
                <Button
                  value={"Imprimer"}
                  onClick={handlePrint}
                  background={"#141063"}
                  textColor={"white"}
                />
              ) : (
                <Button
                  cursor={"not-allowed"}
                  value={"Imprimer"}
                  background={"#cfcfcf"}
                  textColor={"#858585"}
                />
              )}
            </div>
            <div className="flex items-center justify-between px-3 py-2 mt-8 border border-red-500 rounded-sm">
              <div className="flex items-center gap-2">
                <i className="text-2xl text-red-500 mdi mdi-information"></i>
                <span className="text-red-500">
                  Veuiller imprimer le facture avant de le terminer
                </span>
              </div>
              {isPayed ? (
                <Button
                  value={" ✔️ Terminer"}
                  onClick={() => finished(abonementToFacture._id)}
                  background={"#FECD1A"}
                  textColor={"#141063"}
                />
              ) : (
                <Button
                  value={" ✔️ Terminer"}
                  cursor={"not-allowed"}
                  background={"#cfcfcf"}
                  textColor={"#858585"}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Abonement;
