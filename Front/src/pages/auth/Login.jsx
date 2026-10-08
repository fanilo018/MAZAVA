import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
// import axios from "../../api/axios";
import shoot from "../../assets/images/5219922.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Input from "../../components/utils/input";
import Button from "../../components/utils/button";
import axios from "../../api/axios";

const LOGIN_URL = "/login";

function Login() {
  const navigate = useNavigate();
  const [tel, setTel] = useState("");
  const [password, setpassword] = useState("");
  const [typePwd, settypePwd] = useState("password");

  useEffect(() => {
    const verification = JSON.parse(sessionStorage.getItem("auth"));
    if (verification) {
      sessionStorage.removeItem("auth");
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

  //   FORM -------------------------------------
  const reset = () => {
    setTel("");
    setpassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tel || !password) {
      notifError("Veuiller completer tous les champs");
      return;
    } else {
      const donnees = { tel, password };
      console.log("🚀 ~ handleSubmit ~ donnees:", donnees);

      await axios
        .post(LOGIN_URL, JSON.stringify(donnees), {
          headers: { "Content-Type": "application/json" },
          withCredentials: false,
        })
        .then((response) => {
          console.log("🚀 ~ .then ~ response:", response.data);
          if (response.data.connected === "admin") {
            sessionStorage.setItem("auth", JSON.stringify(response.data));
            navigate("/dashboard");
          } else if (response.data.connected === "user") {
            sessionStorage.setItem("auth", JSON.stringify(response.data));
            navigate("/dashboard_client");
          }
        })
        .catch((err) => {
          if (err.response.status === 401) {
            notifError("Mot de passe incorrect");
          } else if (!err?.response) {
            notifError("Le serveur ne répond pas");
          }
          return {};
        });
    }
  };

  return (
    <div className="h-[100dvh] overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100 p-8 flex items-center justify-center bg-[#f3f3f3] auth">
      <div
        className="bg-white relative overflow-hidden shadow-lg h-fit p-10 pt-6 rounded-md border"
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
        <h1 className="text-3xl mb-8 mt-12 text-center">Connexion</h1>
        <form onSubmit={handleSubmit} className="flex m-auto flex-col gap-8">
          <Input
            placeholder={"Téléphone"}
            onChange={(e) => setTel(e.target.value)}
            type={"number"}
          />
          <Input
            placeholder={"Mot de passe"}
            onChange={(e) => setpassword(e.target.value)}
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
              value={"Se connecter"}
              type={"submit"}
              background={"#141063"}
              textColor={"white"}
            />
          </div>
          <small className="mt-2 border w-fit py-1 px-4 rounded-full text-[#141063] hover:bg-slate-100 transition-all">
            <Link to={"/signup"}>
              <i className="mdi mdi-login text-[#141063]"></i>
              S'inscrire
            </Link>
          </small>
        </form>
      </div>
    </div>
  );
}

export default Login;
