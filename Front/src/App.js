import "./App.css";
import "./assets/mdi/css/materialdesignicons.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Layout from "./pages/layout/Layout";
import Dashboard from "./pages/admin/Dashboard";
import Abonement from "./pages/admin/Abonement";
import Utilisateur from "./pages/admin/Utilisateur";
import Equipement from "./pages/admin/Equipement";
import Compte from "./pages/admin/Compte";
import Commande from "./pages/admin/Commande";
import DashboardClient from "./pages/client/DashboardClient";
import ParametreClient from "./pages/client/ParametreClient";

import AbonementClient from "./pages/client/AbonementClient";
import CommandeClient from "./pages/client/CommandeClient";
import Historique from "./pages/client/Historique";
import HistoriqueAdmin from "./pages/admin/HistoriqueAdmin";

function App() {
  return (
    <>
      {/* <Route path="*" element={<Error />} /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signUp" element={<Register />} />
          <Route
            path="/*"
            element={
              <Layout>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/compte" element={<Compte />} />
                  <Route path="/equipement" element={<Equipement />} />
                  <Route path="/commande" element={<Commande />} />
                  <Route path="/utilisateur" element={<Utilisateur />} />
                  <Route path="/abonement" element={<Abonement />} />
                  <Route path="/historique" element={<HistoriqueAdmin />} />
                  <Route
                    path="/dashboard_client"
                    element={<DashboardClient />}
                  />
                  <Route
                    path="/parametre_client"
                    element={<ParametreClient />}
                  />
                  <Route path="/commande_client" element={<CommandeClient />} />
                  <Route
                    path="/abonement_client"
                    element={<AbonementClient />}
                  />
                  <Route path="/historique_client" element={<Historique />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
