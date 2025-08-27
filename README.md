# Application de Gestion de Produits

Une application web moderne pour la gestion de produits avec système d'authentification complet.

## 🚀 Fonctionnalités

### Authentification
- ✅ **Inscription** : Création de compte avec validation complète
- ✅ **Connexion** : Authentification sécurisée avec JWT
- ✅ **Gestion des rôles** : Admin, Client, Fournisseur, Livreur
- ✅ **Protection des routes** : Accès contrôlé selon les permissions
- ✅ **Déconnexion** : Gestion sécurisée de la session

### Interface utilisateur
- 🎨 **Design moderne** : Interface responsive avec Tailwind CSS
- 📱 **Responsive** : Compatible mobile et desktop
- 🔔 **Notifications** : Messages de succès et d'erreur
- ⚡ **Performance** : Optimisé avec React et Vite

## 🛠️ Technologies utilisées

### Frontend
- **React 19** - Bibliothèque UI moderne
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Navigation entre pages
- **Context API** - Gestion d'état globale

### Backend (préparé)
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **JWT** - Authentification sécurisée
- **bcrypt** - Hashage des mots de passe

## 📋 Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- MongoDB installé et en cours d'exécution

## 🚀 Installation et démarrage

### 1. Cloner le projet
```bash
git clone <url-du-repo>
cd App-Gestion-produit-front-NouveauProjet
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration du backend
Assurez-vous que votre backend est configuré avec :
- Port : 5000
- MongoDB URI : `mongodb://127.0.0.1:27017/BackendProduct`
- JWT Secret : `secret_jwt_tres_secure`

### 4. Démarrer l'application
```bash
npm run dev
```

L'application sera accessible à l'adresse : **http://localhost:5173**

## 🔧 Configuration

### Variables d'environnement
Créez un fichier `.env` à la racine du projet :

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME="Gestion Produits"
VITE_APP_VERSION="1.0.0"
```

### Structure des dossiers
```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.jsx      # Navigation principale
│   ├── Footer.jsx      # Pied de page
│   ├── Notification.jsx # Système de notifications
│   └── ProtectedRoute.jsx # Protection des routes
├── contexts/            # Contextes React
│   └── AuthContext.jsx # Contexte d'authentification
├── pages/               # Pages de l'application
│   ├── Accueil.jsx     # Page d'accueil
│   ├── Login.jsx       # Page de connexion
│   └── Register.jsx    # Page d'inscription
├── services/            # Services API
│   └── api.js          # Appels API centralisés
├── config/              # Configuration
│   └── config.js       # Variables de configuration
└── App.jsx              # Composant principal
```

## 📱 Utilisation

### 1. Inscription
- Accédez à `/register`
- Remplissez le formulaire avec vos informations
- Choisissez votre rôle (Client par défaut)
- L'adresse est optionnelle

### 2. Connexion
- Accédez à `/login`
- Entrez votre email et mot de passe
- Vous serez redirigé vers la page d'accueil

### 3. Navigation
- La navbar s'adapte selon votre état de connexion
- Les liens changent selon vos permissions
- Déconnexion disponible dans la navbar

## 🔒 Sécurité

- **Validation côté client** : Vérification des données avant envoi
- **Gestion des erreurs** : Messages d'erreur clairs et sécurisés
- **Protection des routes** : Accès contrôlé selon l'authentification
- **Stockage sécurisé** : Tokens JWT dans le localStorage

## 🧪 Tests

### Test de l'inscription
1. Remplissez le formulaire d'inscription
2. Vérifiez la validation des champs
3. Testez avec des données invalides
4. Vérifiez la redirection après succès

### Test de la connexion
1. Utilisez les identifiants créés
2. Testez avec des identifiants incorrects
3. Vérifiez la persistance de la session
4. Testez la déconnexion

## 🐛 Dépannage

### Problèmes courants

**Erreur de connexion à l'API**
- Vérifiez que le backend est démarré sur le port 5000
- Vérifiez la configuration MongoDB
- Consultez les logs du serveur

**Problèmes d'authentification**
- Vérifiez que le JWT_SECRET est configuré
- Vérifiez la validité des tokens
- Consultez la console du navigateur

**Erreurs de build**
- Vérifiez la version de Node.js
- Supprimez node_modules et réinstallez
- Vérifiez la compatibilité des dépendances

## 📈 Améliorations futures

- [ ] Gestion des produits
- [ ] Tableau de bord administrateur
- [ ] Gestion des commandes
- [ ] Système de notifications push
- [ ] Tests automatisés
- [ ] Documentation API
- [ ] Internationalisation

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Ouvrez une issue sur GitHub
- Contactez l'équipe de développement
- Consultez la documentation

---

**Développé avec ❤️ par l'équipe de développement**
