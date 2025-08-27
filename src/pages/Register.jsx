import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    mdp: '',
    confirmMdp: '',
    adresse: {
      rue: '',
      ville: '',
      codePostal: '',
      pays: ''
    },
    role: 'client' // Rôle par défaut
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  const { register, error: authError, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Gestion des changements dans les champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      // Gestion des champs imbriqués (adresse)
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Effacer les erreurs d'authentification
    if (authError) {
      clearError();
    }
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};
    
    // Validation des champs obligatoires
    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom est requis';
    }
    
    if (!formData.prenom.trim()) {
      newErrors.prenom = 'Le prénom est requis';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'L\'email n\'est pas valide';
    }
    
    if (!formData.mdp) {
      newErrors.mdp = 'Le mot de passe est requis';
    } else if (formData.mdp.length < 6) {
      newErrors.mdp = 'Le mot de passe doit contenir au moins 6 caractères';
    }
    
    if (!formData.confirmMdp) {
      newErrors.confirmMdp = 'La confirmation du mot de passe est requise';
    } else if (formData.mdp !== formData.confirmMdp) {
      newErrors.confirmMdp = 'Les mots de passe ne correspondent pas';
    }
    
    // Validation de l'adresse (optionnelle mais si commencée, compléter)
    if (formData.adresse.rue || formData.adresse.ville || formData.adresse.codePostal || formData.adresse.pays) {
      if (!formData.adresse.rue.trim()) {
        newErrors['adresse.rue'] = 'La rue est requise si vous remplissez l\'adresse';
      }
      if (!formData.adresse.ville.trim()) {
        newErrors['adresse.ville'] = 'La ville est requise si vous remplissez l\'adresse';
      }
      if (!formData.adresse.codePostal.trim()) {
        newErrors['adresse.codePostal'] = 'Le code postal est requis si vous remplissez l\'adresse';
      }
      if (!formData.adresse.pays.trim()) {
        newErrors['adresse.pays'] = 'Le pays est requis si vous remplissez l\'adresse';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const result = await register(formData);
      
      if (result.success) {
        // Redirection vers la page de connexion après inscription réussie
        navigate('/login');
      }
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep === 1) {
      // Validation de l'étape 1
      const step1Errors = {};
      if (!formData.nom.trim()) step1Errors.nom = 'Le nom est requis';
      if (!formData.prenom.trim()) step1Errors.prenom = 'Le prénom est requis';
      if (!formData.email.trim()) step1Errors.email = 'L\'email est requis';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) step1Errors.email = 'L\'email n\'est pas valide';
      
      if (Object.keys(step1Errors).length === 0) {
        setCurrentStep(2);
        setErrors(step1Errors);
      } else {
        setErrors(step1Errors);
      }
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4 navbar-fixed">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {/* Card Container */}
        <div className={`bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Créer un Compte
            </h2>
            <p className="text-gray-600">
              Rejoignez notre plateforme de gestion
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Étape {currentStep} sur 2</span>
              <span className="text-sm text-gray-500">{currentStep === 1 ? 'Informations personnelles' : 'Sécurité et rôle'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-500 to-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(currentStep / 2) * 100}%` }}></div>
            </div>
          </div>
          
          {/* Message d'erreur global */}
          {authError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center space-x-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{authError}</span>
            </div>
          )}
          
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 1 ? (
              /* Étape 1: Informations personnelles */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Prénom */}
                  <div className="space-y-2">
                    <label htmlFor="prenom" className="block text-sm font-semibold text-gray-700">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      placeholder="Votre prénom"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 ${
                        errors.prenom ? 'border-red-300 focus:ring-red-100 focus:border-red-500' : 'border-gray-200'
                      }`}
                    />
                    {errors.prenom && (
                      <p className="text-sm text-red-600">{errors.prenom}</p>
                    )}
                  </div>

                  {/* Nom */}
                  <div className="space-y-2">
                    <label htmlFor="nom" className="block text-sm font-semibold text-gray-700">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 ${
                        errors.nom ? 'border-red-300 focus:ring-red-100 focus:border-red-500' : 'border-gray-200'
                      }`}
                    />
                    {errors.nom && (
                      <p className="text-sm text-red-600">{errors.nom}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    Adresse Email *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 ${
                        errors.email ? 'border-red-300 focus:ring-red-100 focus:border-red-500' : 'border-gray-200'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Bouton Suivant */}
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full py-3 px-6 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Suivant →
                </button>
              </div>
            ) : (
              /* Étape 2: Sécurité et rôle */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Mot de passe */}
                  <div className="space-y-2">
                    <label htmlFor="mdp" className="block text-sm font-semibold text-gray-700">
                      Mot de passe *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <input
                        type="password"
                        id="mdp"
                        name="mdp"
                        value={formData.mdp}
                        onChange={handleChange}
                        placeholder="Votre mot de passe"
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 ${
                          errors.mdp ? 'border-red-300 focus:ring-red-100 focus:border-red-500' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    {errors.mdp && (
                      <p className="text-sm text-red-600">{errors.mdp}</p>
                    )}
                  </div>

                  {/* Confirmation mot de passe */}
                  <div className="space-y-2">
                    <label htmlFor="confirmMdp" className="block text-sm font-semibold text-gray-700">
                      Confirmer le mot de passe *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <input
                        type="password"
                        id="confirmMdp"
                        name="confirmMdp"
                        value={formData.confirmMdp}
                        onChange={handleChange}
                        placeholder="Confirmez votre mot de passe"
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 ${
                          errors.confirmMdp ? 'border-red-300 focus:ring-red-100 focus:border-red-500' : 'border-gray-200'
                        }`}
                      />
                    </div>
                    {errors.confirmMdp && (
                      <p className="text-sm text-red-600">{errors.confirmMdp}</p>
                    )}
                  </div>
                </div>

                {/* Rôle */}
                <div className="space-y-2">
                  <label htmlFor="role" className="block text-sm font-semibold text-gray-700">
                    Rôle *
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300"
                  >
                    <option value="client">Client</option>
                    <option value="fournisseur">Fournisseur</option>
                    <option value="admin">Administrateur</option>
                    <option value="livreur">Livreur</option>
                  </select>
                </div>

                {/* Boutons Navigation */}
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 hover:text-gray-800 transition-all duration-300"
                  >
                    ← Précédent
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Création...</span>
                      </div>
                    ) : (
                      'Créer mon compte'
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
          
          {/* Lien vers la connexion */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Déjà un compte ?{' '}
              <Link
                to="/login"
                className="text-green-600 hover:text-green-800 font-semibold hover:underline transition-colors duration-300"
              >
                Se connecter
              </Link>
            </p>
          </div>

          {/* Retour à l'accueil */}
          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-gray-500 hover:text-gray-700 text-sm hover:underline transition-colors duration-300"
            >
              ← Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
