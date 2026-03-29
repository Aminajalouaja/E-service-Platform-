import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import DemandeForm from "./pages/DemandeForm";
import MesDemandes from "./pages/MesDemandes";
import Factures from "./pages/Factures";
import Paiement from "./pages/Paiement";
import LandingPage from "./pages/LandingPage";
import AllServices from "./pages/AllServices";
import AboutPage from "./pages/AboutPage";

import ClientDashboard from "./pages/Client/ClientDashboard";
import FournisseurDashboard from "./pages/fournisseur/FournisseurDashboard";
import FournisseurDemandes from "./pages/fournisseur/FournisseurDemandess";
import FournisseurServices from "./pages/fournisseur/FournisseurServices";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminServices from "./pages/admin/AdminServices";
import AdminDemandes from "./pages/admin/AdminDemandes";
import AdminFactures from "./pages/admin/AdminFactures";
import AdminTransactions from "./pages/admin/AdminTransactions";
import FournisseurProfile from './pages/fournisseur/FournisseurProfile';
import FournisseurSettings from './pages/fournisseur/FournisseurSettings';
import ClientProfile from './pages/Client/ClientProfile';
import ClientSettings from './pages/Client/ClientSettings';
import AdminProfile from './pages/admin/AdminProfile';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/all-services" element={<AllServices />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Client routes */}
          <Route path="/dashboard" element={
            <PrivateRoute roles={["client"]}>
              <ClientDashboard />
            </PrivateRoute>
          } />
          <Route path="/services" element={
            <PrivateRoute roles={["client"]}>
              <Services />
            </PrivateRoute>
          } />
          <Route path="/demande/:idService" element={
            <PrivateRoute roles={["client"]}>
              <DemandeForm />
            </PrivateRoute>
          } />
          <Route path="/mes-demandes" element={
            <PrivateRoute roles={["client"]}>
              <MesDemandes />
            </PrivateRoute>
          } />
          <Route path="/factures" element={
            <PrivateRoute roles={["client"]}>
              <Factures />
            </PrivateRoute>
          } />
          <Route path="/paiement/:idFacture" element={
            <PrivateRoute roles={["client"]}>
              <Paiement />
            </PrivateRoute>
          } />

          <Route path="/Client/profile" element={<PrivateRoute roles={["client"]}><ClientProfile /></PrivateRoute>} />
<Route path="/Client/settings" element={<PrivateRoute roles={["client"]}><ClientSettings /></PrivateRoute>} />

          {/* Fournisseur routes */}
          <Route path="/fournisseur/dashboard" element={
            <PrivateRoute roles={["fournisseur"]}>
              <FournisseurDashboard />
            </PrivateRoute>
          } />
          <Route path="/fournisseur/demandes" element={
            <PrivateRoute roles={["fournisseur"]}>
              <FournisseurDemandes />
            </PrivateRoute>
          } />
          <Route path="/fournisseur/services" element={
            <PrivateRoute roles={["fournisseur"]}>
              <FournisseurServices />
            </PrivateRoute>
          } />


          <Route path="/fournisseur/profile" element={
    <PrivateRoute roles={['fournisseur']}>
        <FournisseurProfile />
    </PrivateRoute>
} />
<Route path="/fournisseur/settings" element={
    <PrivateRoute roles={['fournisseur']}>
        <FournisseurSettings />
    </PrivateRoute>
} />

          {/* Admin routes */}
          <Route path="/admin/dashboard" element={
            <PrivateRoute roles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          } />
          <Route path="/admin/users" element={
            <PrivateRoute roles={["admin"]}>
              <AdminUsers />
            </PrivateRoute>
          } />
          <Route path="/admin/services" element={
            <PrivateRoute roles={["admin"]}>
              <AdminServices />
            </PrivateRoute>
          } />
          <Route path="/admin/demandes" element={
            <PrivateRoute roles={["admin"]}>
              <AdminDemandes />
            </PrivateRoute>
          } />
          <Route path="/admin/factures" element={
            <PrivateRoute roles={["admin"]}>
              <AdminFactures />
            </PrivateRoute>
          } />
          <Route path="/admin/transactions" element={
            <PrivateRoute roles={["admin"]}>
              <AdminTransactions />
            </PrivateRoute>
          } />

          <Route path="/admin/profile" element={<PrivateRoute roles={["admin"]}><AdminProfile /></PrivateRoute>} />
<Route path="/admin/settings" element={<PrivateRoute roles={["admin"]}><AdminSettings /></PrivateRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;