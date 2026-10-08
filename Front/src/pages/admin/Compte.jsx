import React, { useEffect, useState } from "react";
import CardDemande from "../../components/admin/cardDemande";
import Input from "../../components/utils/input";
import notFound from "../../assets/images/error-404.jpg";
import axios from "../../api/axios";

function Compte() {
  const [data, setData] = useState([]);
  const [state, setstate] = useState(false);
  useEffect(() => {
    axios.get("/demandes").then((res) => {
      setData(res.data);
    });
  }, [state]);
  const handleSearch = (event) => {
    const query = event.toLowerCase();
    console.log("🚀 ~ handleSearch ~ query:", query);
    if (query) {
      setData(
        data.filter(
          (e) =>
            e.nom.toLowerCase().includes(query) ||
            e.prenom.toLowerCase().includes(query) ||
            e.cin.toLowerCase().includes(query) ||
            e.tel.includes(query)
        )
      );
    } else {
      setstate(!state);
    }
  };
  return (
    <div className="px-4 pb-6 relative h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100">
      <div className="bg-[#f3f3f3] border-b border-neutral-300 pt-3 mb-4 sticky top-0">
        <h1 className="font-bold mb-3">Compte</h1>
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
        {data.length > 0 ? (
          data.map((d) => <CardDemande id={d._id} data={d} key={d._id} />)
        ) : (
          <div className="bg-white py-4 w-full gap-6 px-8 border flex flex-col justify-center items-center">
            <img src={notFound} alt="" width={"30%"} />
            <span>Aucune demande disponible</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Compte;
