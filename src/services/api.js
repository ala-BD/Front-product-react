import { config } from '../config/config';

// Fonction utilitaire pour les appels API
const apiCall = async (endpoint, options = {}) => {
  const url = `${config.API_BASE_URL}${endpoint}`;
  
  const configOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, configOptions);
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const message = typeof payload === 'string' ? payload : (payload?.message || 'Erreur serveur');
      const enrichedError = new Error(message);
      enrichedError.status = response.status;
      throw enrichedError;
    }

    return payload;
  } catch (error) {
    // Normaliser l'erreur de JSON parsing (Unexpected token '<')
    if (error instanceof SyntaxError) {
      const parseError = new Error('Réponse non JSON reçue depuis le serveur. Vérifiez l’URL de l’API et les endpoints.');
      parseError.cause = error;
      throw parseError;
    }
    throw error;
  }
};

// Service d'authentification
export const authService = {
  // Inscription
  async register(userData) {
    return apiCall('/api/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Connexion
  async login(credentials) {
    try {
      return await apiCall('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    } catch (error) {
      if (error?.status === 404) {
        // Fallback possible si le backend expose /api/users/login
        return await apiCall('/api/users/login', {
          method: 'POST',
          body: JSON.stringify(credentials),
        });
      }
      throw error;
    }
  },

  // Sauvegarder le token dans le localStorage
  saveToken(token) {
    localStorage.setItem(config.TOKEN_KEY, token);
  },

  // Récupérer le token
  getToken() {
    return localStorage.getItem(config.TOKEN_KEY);
  },

  // Supprimer le token (déconnexion)
  removeToken() {
    localStorage.removeItem(config.TOKEN_KEY);
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated() {
    return !!this.getToken();
  }
};

// Service utilisateur
export const userService = {
  // Obtenir les informations de l'utilisateur connecté
  async getCurrentUser() {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    
    return apiCall('/api/users/me', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Mettre à jour le profil utilisateur
  async updateProfile(userData) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    
    return apiCall('/api/users/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    });
  },

  // Obtenir tous les utilisateurs (admin seulement)
  async getAllUsers() {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    
    return apiCall('/api/users', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Obtenir un utilisateur par ID
  async getUserById(id) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    
    return apiCall(`/api/users/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Supprimer un utilisateur
  async deleteUser(id) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    
    return apiCall(`/api/users/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }
};

// Service Admin
export const adminService = {
  async getAdminById(id) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    return apiCall(`/api/admins/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
  },

  async getAdmins() {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    return apiCall('/api/admins', {
      headers: { 'Authorization': `Bearer ${token}` },
    });
  },

  async createAdmin(adminData) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    return apiCall('/api/admins', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(adminData),
    });
  },

  async deleteAdmin(id) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    return apiCall(`/api/admins/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });
  },

  async updateAdmin(id, adminData) {
    const token = authService.getToken();
    if (!token) throw new Error('Non authentifié');
    return apiCall(`/api/admins/${id}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(adminData),
    });
  },
};
