import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { userService } from '../services/api';
import { formatUserRole, formatUserStatus } from '../config/config';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Profile() {
  const { user, logout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const data = await userService.getCurrentUser();
        setUserData(data);
      } catch (error) {
        setError(error.message);
        if (error.message === 'Non authentifié') {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };

    if (user?.isAuthenticated) {
      fetchUserData();
    }
  }, [user, logout]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100 py-8 navbar-fixed">
        <div className="max-w-4xl mx-auto px-4">
          {/* En-tête */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Profil Utilisateur
            </h1>
            <p className="text-gray-600">
              Gérez vos informations personnelles et vos paramètres
            </p>
          </div>

          {/* Informations utilisateur */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Informations personnelles */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Informations personnelles
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet
                  </label>
                  <p className="text-gray-900">
                    {userData?.prenom} {userData?.nom}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <p className="text-gray-900">{userData?.email}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rôle
                  </label>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {formatUserRole(userData?.role)}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Statut
                  </label>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    userData?.statut === 'actif' 
                      ? 'bg-green-100 text-green-800'
                      : userData?.statut === 'bloqué'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {formatUserStatus(userData?.statut)}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Membre depuis
                  </label>
                  <p className="text-gray-900">
                    {userData?.createdAt 
                      ? new Date(userData.createdAt).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })
                      : 'Information non disponible'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Adresse */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Adresse
              </h2>
              
              {userData?.adresse && (
                userData.adresse.rue || userData.adresse.ville || userData.adresse.codePostal || userData.adresse.pays ? (
                  <div className="space-y-3">
                    {userData.adresse.rue && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Rue
                        </label>
                        <p className="text-gray-900">{userData.adresse.rue}</p>
                      </div>
                    )}
                    
                    {userData.adresse.ville && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Ville
                        </label>
                        <p className="text-gray-900">{userData.adresse.ville}</p>
                      </div>
                    )}
                    
                    {userData.adresse.codePostal && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Code postal
                        </label>
                        <p className="text-gray-900">{userData.adresse.codePostal}</p>
                      </div>
                    )}
                    
                    {userData.adresse.pays && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Pays
                        </label>
                        <p className="text-gray-900">{userData.adresse.pays}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">
                    Aucune adresse renseignée
                  </p>
                )
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow-md p-6 mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Actions
            </h2>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => window.history.back()}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Retour
              </button>
              
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
