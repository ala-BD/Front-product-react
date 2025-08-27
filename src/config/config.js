// Configuration de l'application
export const config = {
  // URL de l'API backend
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  
  // Configuration des timeouts
  API_TIMEOUT: 10000, // 10 secondes
  
  // Configuration des notifications
  NOTIFICATION_DURATION: 5000, // 5 secondes
  
  // Configuration de l'authentification
  TOKEN_KEY: 'auth_token',
  USER_KEY: 'user_data',
  
  // Rôles disponibles
  ROLES: {
    ADMIN: 'admin',
    CLIENT: 'client',
    FOURNISSEUR: 'fournisseur',
    LIVREUR: 'livreur'
  },
  
  // Statuts utilisateur
  USER_STATUS: {
    ACTIF: 'actif',
    INACTIF: 'inactif',
    BLOQUE: 'bloqué'
  }
};

// Validation des rôles
export const isValidRole = (role) => {
  return Object.values(config.ROLES).includes(role);
};

// Validation des statuts
export const isValidStatus = (status) => {
  return Object.values(config.USER_STATUS).includes(status);
};

// Formatage des données utilisateur pour l'affichage
export const formatUserRole = (role) => {
  const roleLabels = {
    [config.ROLES.ADMIN]: 'Administrateur',
    [config.ROLES.CLIENT]: 'Client',
    [config.ROLES.FOURNISSEUR]: 'Fournisseur',
    [config.ROLES.LIVREUR]: 'Livreur'
  };
  
  return roleLabels[role] || role;
};

export const formatUserStatus = (status) => {
  const statusLabels = {
    [config.USER_STATUS.ACTIF]: 'Actif',
    [config.USER_STATUS.INACTIF]: 'Inactif',
    [config.USER_STATUS.BLOQUE]: 'Bloqué'
  };
  
  return statusLabels[status] || status;
};
