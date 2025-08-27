import ProtectedRoute from '../components/ProtectedRoute';

export default function DashboardLivreur() {
  return (
    <ProtectedRoute roles={["livreur"]}>
      <div className="min-h-screen bg-gray-50 navbar-fixed">
        <div className="max-w-7xl mx-auto p-6">
          <h1 className="text-3xl font-bold mb-4">Tableau de bord Livreur</h1>
          <p className="text-gray-700">Bienvenue sur votre espace livreur.</p>
        </div>
      </div>
    </ProtectedRoute>
  );
}


