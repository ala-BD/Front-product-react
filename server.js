import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Base de données simulée (en mémoire pour le test)
let users = [];

// Routes d'authentification
app.post('/api/users', async (req, res) => {
  try {
    const { nom, prenom, email, mdp, adresse, role } = req.body;
    
    // Vérifier si l'email existe déjà
    if (users.find(user => user.email === email)) {
      return res.status(400).json({ message: 'Email déjà utilisé.' });
    }
    
    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(mdp, 12);
    
    // Créer l'utilisateur
    const newUser = {
      id: Date.now().toString(),
      nom,
      prenom,
      email,
      mdp: hashedPassword,
      adresse: adresse || {},
      role,
      statut: 'actif',
      createdAt: new Date()
    };
    
    users.push(newUser);
    
    // Retourner l'utilisateur sans le mot de passe
    const { mdp: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({ 
      message: 'Utilisateur créé avec succès', 
      user: userWithoutPassword 
    });
    
  } catch (error) {
    console.error('Erreur inscription:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, mdp } = req.body;
    
    // Trouver l'utilisateur
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    
    // Vérifier le mot de passe
    const isValidPassword = await bcrypt.compare(mdp, user.mdp);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    
    // Générer le token JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      'secret_jwt_tres_secure',
      { expiresIn: '1d' }
    );
    
    // Retourner l'utilisateur sans le mot de passe
    const { mdp: _, ...userWithoutPassword } = user;
    
    res.status(200).json({ token, user: userWithoutPassword });
    
  } catch (error) {
    console.error('Erreur connexion:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Route de test
app.get('/', (req, res) => {
  res.send('🚀 Backend de test opérationnel');
});

// Route pour obtenir l'utilisateur connecté
app.get('/api/users/me', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token manquant' });
    }
    
    const decoded = jwt.verify(token, 'secret_jwt_tres_secure');
    const user = users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    const { mdp: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
    
  } catch (error) {
    res.status(401).json({ message: 'Token invalide' });
  }
});

// Route pour obtenir tous les utilisateurs
app.get('/api/users', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token manquant' });
    }
    
    const decoded = jwt.verify(token, 'secret_jwt_tres_secure');
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé : rôle insuffisant' });
    }
    
    const usersWithoutPasswords = users.map(user => {
      const { mdp: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
    
    res.json(usersWithoutPasswords);
    
  } catch (error) {
    res.status(401).json({ message: 'Token invalide' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur de test lancé sur http://localhost:${PORT}`);
  console.log('📝 Routes disponibles:');
  console.log('  POST /api/users - Inscription');
  console.log('  POST /api/auth/login - Connexion');
  console.log('  GET /api/users/me - Profil utilisateur');
  console.log('  GET /api/users - Liste utilisateurs (admin)');
});
