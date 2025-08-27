import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Notification from './components/Notification';
import Accueil from './pages/Accueil';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardClient from './pages/DashboardClient';
import DashboardFournisseur from './pages/DashboardFournisseur';
import DashboardLivreur from './pages/DashboardLivreur';
// Admin management pages
import AdminAdd from './pages/admin/AdminAdd';
import AdminList from './pages/admin/AdminList';
import FournisseurAdd from './pages/admin/FournisseurAdd';
import FournisseurList from './pages/admin/FournisseurList';
import ClientAdd from './pages/admin/ClientAdd';
import ClientList from './pages/admin/ClientList';
import AdminEdit from './pages/admin/AdminEdit';
import FournisseurEdit from './pages/admin/FournisseurEdit';
import ClientEdit from './pages/admin/ClientEdit';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard-admin" element={<DashboardAdmin />} />
              <Route path="/dashboard-client" element={<DashboardClient />} />
              <Route path="/dashboard-fournisseur" element={<DashboardFournisseur />} />
              <Route path="/dashboard-livreur" element={<DashboardLivreur />} />
              {/* Admin management routes */}
              <Route path="/admin/add" element={<AdminAdd />} />
              <Route path="/admin/list" element={<AdminList />} />
              <Route path="/fournisseur/add" element={<FournisseurAdd />} />
              <Route path="/fournisseur/list" element={<FournisseurList />} />
              <Route path="/client/add" element={<ClientAdd />} />
              <Route path="/client/list" element={<ClientList />} />
              <Route path="/admin/edit/:id" element={<AdminEdit />} />
              <Route path="/fournisseur/edit/:id" element={<FournisseurEdit />} />
              <Route path="/client/edit/:id" element={<ClientEdit />} />
            </Routes>
          </main>
          <Footer />
          <Notification />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;