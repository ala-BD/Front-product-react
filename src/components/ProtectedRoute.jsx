import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function ProtectedRoute({ children, roles = [] }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Utilisateur non connecté, rediriger vers la page de connexion
        navigate('/login');
        return;
      }

      // Si des rôles sont spécifiés, vérifier que l'utilisateur a un des rôles requis
      if (roles.length > 0 && !roles.includes(user.role)) {
        // Rôle insuffisant, rediriger vers le dashboard approprié
        switch (user.role) {
          case 'admin':
            navigate('/dashboard-admin');
            break;
          case 'client':
            navigate('/dashboard-client');
            break;
          case 'fournisseur':
            navigate('/dashboard-fournisseur');
            break;
          case 'livreur':
            navigate('/dashboard-livreur');
            break;
          default:
            navigate('/');
        }
        return;
      }
    }
  }, [user, loading, roles, navigate]);

  // Afficher un indicateur de chargement pendant la vérification
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Si l'utilisateur n'est pas connecté ou n'a pas le bon rôle, ne rien afficher
  if (!user || (roles.length > 0 && !roles.includes(user.role))) {
    return null;
  }

  // Afficher le contenu protégé
  return children;
}
