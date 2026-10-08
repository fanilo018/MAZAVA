import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { motion } from "framer-motion";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/images/5219922.png";

function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isAdmin, setisAdmin] = useState(false);

  let isTab = useMediaQuery({ query: "(max-width: 768px)" });

  useEffect(() => {
    const verification = JSON.parse(sessionStorage.getItem("auth"));
    if (verification) {
      if (verification.connected === "admin") {
        setisAdmin(true);
      } else if (verification.connected === "user") {
        setisAdmin(false);
      }
    } else {
      navigate("/login");
    }
  }, []);

  const [isOpen, setIsOpen] = useState(isTab ? false : true);
  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  const sidebar_animation = isTab
    ? {
        open: {
          x: 0,
          width: "18rem",
          transition: {
            damping: 40,
          },
        },
        closed: {
          x: -250,
          width: 0,
          transition: {
            damping: 40,
          },
        },
      }
    : {
        open: {
          width: "18rem",
          transition: {
            damping: 40,
          },
        },
        closed: {
          width: "5rem",
          transition: {
            damping: 40,
          },
        },
      };

  useEffect(() => {
    if (isTab) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  }, [isTab]);

  useEffect(() => {
    isTab && setIsOpen(false);
  }, [pathname]);

  return (
    <div>
      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 max-h-screen z-[998] bg-black/50 ${
          isOpen ? "block" : "hidden"
        }`}
      ></div>
      <motion.div
        variants={sidebar_animation}
        initial={{ x: isTab ? -250 : 0 }}
        animate={isOpen ? "open" : "closed"}
        className="bg-white border-r shadow-sm text-gray p-5 z-[999] w-[18rem] h-screen overflow-hidden md:relative fixed"
      >
        <motion.div
          animate={isOpen ? { rotate: 0 } : { rotate: 180 }}
          className="absolute  w-fit right-5 border rounded-full bg-slate-200 bottom-6"
        >
          <i
            className="mdi mdi-chevron-left text-3xl cursor-pointer"
            onClick={handleOpen}
          />
        </motion.div>
        {/*//! LOGO */}
        <div className="flex items-center gap-[1.5rem] font-medium border-b-2 border-[#FECD1A] pb-1">
          {/* <i className="mdi mdi-xmpp text-5xl"></i> */}
          <img
            src={logo}
            alt=""
            className="w-10 object-cover h-14 border-none"
            style={{ translate: "0 -10px" }}
          />
          <h1 className="font-extrabold text-2xl whitespace-pre text-[#141063]">
            M A Z A V A
          </h1>
        </div>
        {/*//! Menus */}
        <div className="flex flex-col h-full">
          <ul className="whitespace-pre pt-4 text-[1rem] flex flex-col gap-5 font-medium overflow-x-hidden scrollbar-thin scrollbar-tract-white scrollbar-thumb-slate-100 h-[82%] md:max-h-[80%] ">
            {/* //! IsAdmin */}
            {isAdmin ? (
              <>
                <li>
                  <NavLink to="/dashboard" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-grid-large icon_menu"></i>
                    Tableau de bord
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/compte" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-account-plus icon_menu"></i>
                    Comptes
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/equipement" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-led-on icon_menu"></i>
                    Equipements
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/abonement" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-account-plus icon_menu"></i>
                    Abonements
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/commande" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-led-on icon_menu"></i>
                    Commandes
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/utilisateur" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-account-multiple icon_menu"></i>
                    Utilisateurs
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/historique" className={"link transition-all"}>
                    <i className="mdi text-[22px] mdi-account-multiple icon_menu"></i>
                    Historiques
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                {/*//! IsUSer */}
                <li>
                  <NavLink
                    to="/dashboard_client"
                    className={"link transition-all"}
                  >
                    <i className="mdi text-[22px] mdi-grid-large icon_menu"></i>
                    Tableau de bord
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/commande_client"
                    className={"link transition-all"}
                  >
                    <i className="mdi text-[22px] mdi-led-on icon_menu"></i>
                    Commandes
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/abonement_client"
                    className={"link transition-all"}
                  >
                    <i className="mdi text-[22px] mdi-account-plus icon_menu"></i>
                    Abonements en cours
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/parametre_client"
                    className={"link transition-all"}
                  >
                    <i className="mdi text-[22px] mdi-account-plus icon_menu"></i>
                    Parametres
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/historique_client"
                    className={"link transition-all"}
                  >
                    <i className="mdi text-[22px] mdi-account-plus icon_menu"></i>
                    Historiques
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </motion.div>
      <div
        className="w-8 h-8 flex items-center justify-center text-3xl md:hidden absolute top-1.5 left-1 rounded-md cursor-pointer shadow-md border bg-white"
        onClick={() => setIsOpen(true)}
      >
        <i className="mdi mdi-menu"></i>
      </div>
    </div>
  );
}

export default Sidebar;
