import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Vérifier si l'utilisateur est déjà connecté au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          // Optionnel : récupérer les infos utilisateur depuis le backend
          // const userData = await userService.getCurrentUser();
          // setUser(userData);
          setUser({ isAuthenticated: true }); // Version simplifiée
        }
      } catch (error) {
        console.error('Erreur lors de la vérification d\'authentification:', error);
        authService.removeToken();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Connexion
  const login = async (email, mdp) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authService.login({ email, mdp });
      
      // Sauvegarder le token
      authService.saveToken(response.token);
      
      // Mettre à jour l'état utilisateur
      setUser({
        ...response.user,
        isAuthenticated: true,
      });
      
      return { success: true, user: response.user };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Inscription
  const register = async (userData) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authService.register(userData);
      
      // Optionnel : connecter automatiquement l'utilisateur après inscription
      // return await login(userData.email, userData.mdp);
      
      return { success: true, message: response.message };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Déconnexion
  const logout = () => {
    authService.removeToken();
    setUser(null);
    setError(null);
  };

  // Effacer les erreurs
  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
    isAuthenticated: !!user?.isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
