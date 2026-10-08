import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  // useEffect(() => {
  //   const authData = sessionStorage.getItem("auth");
  //   const sessionData = sessionStorage.getItem("session");
  //   if (authData && sessionData) {
  //     const session = JSON.parse(sessionStorage.getItem("session"));
  //   } else {
  //     navigate("/login");
  //   }
  // }, []);

  const [label, setLabel] = useState("Tableau de bord");
  const getLabel = (label) => {
    setLabel(label);
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 mx-auto bg-[#f3f3f3] overflow-hidden dark:bg-dark-bg1">
        {children}
      </main>
    </div>
  );
}

export default Layout;
