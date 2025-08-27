import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Sidebar from '../components/admin/Sidebar';
import Topbar from '../components/admin/Topbar';
import KpiCards from '../components/admin/KpiCards';
import { SalesOverview, CategoryDistribution, WeeklyOrders } from '../components/admin/Charts';
import FiltersBar from '../components/admin/FiltersBar';
import { TasksWidget, ActivityWidget, CalendarWidget } from '../components/admin/Widgets';
import DataTable from '../components/admin/DataTable';

export default function DashboardAdmin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/');
      return;
    }
    
    setStats({
      totalUsers: 156,
      totalProducts: 89,
      totalOrders: 234,
      totalRevenue: 45678,
    });
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <ProtectedRoute roles={['admin']}>
      <div className="min-h-screen bg-gray-50 navbar-fixed flex">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Topbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Administrateur</h1>
                <p className="text-gray-600">Bienvenue, {user?.prenom} {user?.nom}</p>
              </div>
              <button onClick={handleLogout} className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 text-white">Déconnexion</button>
            </div>

            <FiltersBar onFilter={() => {}} />
            <KpiCards stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="col-span-2 bg-white rounded-2xl shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Vue d'ensemble des ventes</h2>
                <SalesOverview />
              </div>
              <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Répartition par catégorie</h2>
                <CategoryDistribution />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Commandes hebdomadaires</h2>
              <WeeklyOrders />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <TasksWidget />
              <ActivityWidget />
              <CalendarWidget />
            </div>

            <DataTable rows={sampleUsers} />
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

const sampleUsers = [
  { id: '1', nom: 'Dupont', prenom: 'Jean', email: 'jean.dupont@example.com', role: 'admin', statut: 'actif' },
  { id: '2', nom: 'Martin', prenom: 'Sophie', email: 'sophie.martin@example.com', role: 'client', statut: 'actif' },
  { id: '3', nom: 'Bernard', prenom: 'Paul', email: 'paul.bernard@example.com', role: 'fournisseur', statut: 'inactif' },
  { id: '4', nom: 'Moreau', prenom: 'Julie', email: 'julie.moreau@example.com', role: 'livreur', statut: 'actif' },
  { id: '5', nom: 'Roux', prenom: 'Luc', email: 'luc.roux@example.com', role: 'client', statut: 'actif' },
  { id: '6', nom: 'Garcia', prenom: 'Emma', email: 'emma.garcia@example.com', role: 'client', statut: 'bloqué' },
  { id: '7', nom: 'Petit', prenom: 'Hugo', email: 'hugo.petit@example.com', role: 'client', statut: 'actif' },
];
