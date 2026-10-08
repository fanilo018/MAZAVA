import React, { useEffect, useState } from "react";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import Card from "../../components/admin/cardEquip";
import notFound from "../../assets/images/error-404.jpg";
import styles from "../../components/utils/utils.module.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../api/axios";

const initialData = {
  nom: "",
  detail: "",
  type: "",
  prix: "",
  delais: 0,
  stockages: 0,
};

const Equipement = () => {
  const [isNew, setIsNew] = useState(false);
  const [state, setState] = useState(false);
  const [isLocation, setIsLocation] = useState(false);
  const [allData, setAllData] = useState([]);
  const [datas, setDatas] = useState(initialData);

  useEffect(() => {
    fetchEquipements();
  }, [state]);

  const fetchEquipements = async () => {
    try {
      const res = await axios.get("/equipement");
      setAllData(res.data);
      console.log("Données reçues :", res.data);
    } catch (err) {
      console.error("Erreur lors de la récupération des données :", err);
    }
  };

  const resetDatas = () => setDatas(initialData);

  const notifError = (message) => toast.error(message, toastOptions());

  const notifSuccess = (message) => toast.success(message, toastOptions());

  const toastOptions = () => ({
    position: "bottom-right",
    autoClose: 3500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatas((prev) => ({ ...prev, [name]: value }));
  };

  const createEquipement = async (e) => {
    e.preventDefault();
    if (!datas.nom || !datas.detail || !datas.type) {
      return notifError("Veuillez compléter tous les champs");
    }

    try {
      await axios.post("/equipement", datas);
      setIsNew(false);
      notifSuccess("Ajout avec succès");
      toggleState();
    } catch (err) {
      console.error("Erreur lors de l'ajout :", err);
      notifError("Erreur lors de l'ajout");
    }
  };

  const toggleState = () => setState((prev) => !prev);

  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery) {
      const filteredData = allData.filter((item) =>
        item.nom.toLowerCase().includes(lowerQuery)
      );
      setAllData(filteredData);
    } else {
      toggleState();
    }
  };

  const handleDeleteSuccess = () => toggleState();

  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden">
      <Header onSearch={handleSearch} onNew={() => setIsNew(true)} />
      <Content
        allData={allData}
        onDeleteSuccess={handleDeleteSuccess}
        notFoundImg={notFound}
      />
      {isNew && (
        <CreateModal
          isLocation={isLocation}
          onClose={() => {
            setIsNew(false);
            resetDatas();
          }}
          onSubmit={createEquipement}
          onChange={handleChange}
          setIsLocation={setIsLocation}
        />
      )}
    </div>
  );
};

const Header = ({ onSearch, onNew }) => (
  <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
    <h1 className="font-bold mb-3">Equipement</h1>
    <div className="flex items-center justify-between py-4 gap-10">
      <Input
        placeholder="Recherche . . ."
        width="400px"
        onChange={(e) => onSearch(e.target.value)}
        type="text"
      />
      <Button
        onClick={onNew}
        value="Nouveau +"
        background="#141063"
        textColor="white"
      />
    </div>
  </div>
);

const Content = ({ allData, onDeleteSuccess, notFoundImg }) => (
  <div className="flex justify-center flex-wrap gap-4">
    {allData.length > 0 ? (
      allData.map((data) => (
        <Card key={data} data={data} onDeleteSuccess={onDeleteSuccess} />
      ))
    ) : (
      <NotFound notFoundImg={notFoundImg} />
    )}
  </div>
);

const NotFound = ({ notFoundImg }) => (
  <div className="bg-white py-4 w-full gap-6 px-8 border flex flex-col justify-center items-center">
    <img src={notFoundImg} alt="Aucun equipement disponible" width="30%" />
    <span>Aucun equipement disponible</span>
  </div>
);

const CreateModal = ({
  isLocation,
  onClose,
  onSubmit,
  onChange,
  setIsLocation,
}) => (
  <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-[999]">
    <div className="bg-white w-96 relative p-8">
      <i
        className="mdi mdi-close-circle text-red-500 text-2xl cursor-pointer absolute top-1.5 right-2"
        onClick={onClose}
      ></i>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <h1 className="text-center">Informations</h1>
        <InputField label="Nom" name="nom" onChange={onChange} />
        <TextAreaField label="Détails" name="detail" onChange={onChange} />
        <SelectType onChange={onChange} setIsLocation={setIsLocation} />
        <InputField label="Prix / jour (Ar)" name="prix" onChange={onChange} />
        {isLocation && (
          <>
            <InputField label="Délai (jrs)" name="delais" onChange={onChange} />
            <InputField
              label="Stockages"
              name="stockages"
              onChange={onChange}
            />
          </>
        )}
        <ActionButtons onClose={onClose} />
      </form>
    </div>
  </div>
);

const InputField = ({ label, name, onChange }) => (
  <div className="flex flex-col">
    <span>{label}</span>
    <Input name={name} onChange={onChange} type="text" />
  </div>
);

const TextAreaField = ({ label, name, onChange }) => (
  <div className="flex flex-col">
    <span>{label}</span>
    <textarea
      onChange={onChange}
      name={name}
      className={styles.input}
      rows="5"
    ></textarea>
  </div>
);

const SelectType = ({ onChange, setIsLocation }) => (
  <div className="flex flex-col">
    <span>Type</span>
    <select
      name="type"
      onChange={(e) => {
        setIsLocation(e.target.value === "location");
        onChange(e);
      }}
      style={{ cursor: "pointer" }}
      className={styles.input}
    >
      <option value="">Type</option>
      <option value="location">Location</option>
      <option value="service">Service</option>
    </select>
  </div>
);

const ActionButtons = ({ onClose }) => (
  <div className="flex mt-6 items-baseline gap-3">
    <Button
      onClick={onClose}
      value="Annuler"
      width="100%"
      background="#FECD1A"
      textColor="#141063"
    />
    <Button
      type="submit"
      value="Enregistrer"
      width="100%"
      background="#141063"
      textColor="white"
    />
  </div>
);

export default Equipement;
