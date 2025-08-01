import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Styles pour la police Montserrat
const montserratStyle = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');
`;

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string; form?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Ajouter la police Montserrat au chargement de la page
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = montserratStyle;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};
    let isValid = true;

    if (!username) {
      newErrors.username = 'Le nom d\'utilisateur est requis';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Le mot de passe est requis';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrors({});

    if (validateForm()) {
      setIsLoading(true);
      try {
        const response = await axios.post('http://localhost:5000/api/login', {
          username: username,
          password: password,
        });

        setIsLoading(false);
        console.log('Réponse du backend:', response.data);
        if (response.data && response.data.access_token) {
          // Stocker les informations de l'utilisateur (y compris le token)
          localStorage.setItem('user', JSON.stringify(response.data));
          
          // Rediriger vers le tableau de bord
          navigate('/dashboard');
          window.location.reload(); // Important pour que App.js mette à jour l'état de currentUser
        } else {
          setErrors({ form: 'Réponse inattendue du serveur. Token manquant.' });
        }
      } catch (error) {
        setIsLoading(false);
        if (axios.isAxiosError(error) && error.response) {
          console.error('Erreur de connexion backend:', error.response.data);
          setErrors({ form: error.response.data.msg || 'Échec de la connexion. Veuillez vérifier vos identifiants.' });
        } else {
          console.error('Erreur de connexion:', error);
          setErrors({ form: 'Impossible de se connecter au serveur. Veuillez réessayer plus tard.' });
        }
      }
    } else {
      console.log('Validation échouée');
    }
  };

  const handleForgotPassword = () => {
    // Logique pour la récupération de mot de passe
    console.log('Mot de passe oublié');
  };

  const handleCreateAccount = () => {
    // Logique pour la création de compte
    console.log('Créer un compte');
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center" 
      style={{ 
        fontFamily: 'Montserrat, sans-serif',
        backgroundImage: 'url("/background.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="flex w-full max-w-5xl rounded-xl overflow-hidden shadow-2xl">
        {/* Partie gauche avec l'image de fond */}
        <div className="hidden md:flex md:w-1/2 bg-cover bg-center relative">
          <img 
            src="/photo1.png" 
            alt="Famivac Welcome" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Overlay foncé pour améliorer la lisibilité du texte blanc */}
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-12 z-10">
            <h1 className="text-4xl font-bold mb-4">Bienvenue !</h1>
            <p className="text-lg text-center">
              Connectez-vous pour accéder à votre espace intranet
            </p>
          </div>
        </div>

        {/* Partie droite avec le formulaire */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12">
          <div className="max-w-md mx-auto">
            <div className="flex justify-center mb-8">
              <img src="/logo1.png" alt="Logo Famivac" className="h-12" />
            </div>
              
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label 
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nom d'utilisateur
                </label>
                <div className="relative">
                  <input 
                    type="text"
                    id="username"
                    name="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={`block w-full px-4 py-3 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500`}
                    placeholder="Entrez votre nom d'utilisateur"
                    disabled={isLoading}
                  />
                  {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
                </div>
              </div>

              <div>
                <label 
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Mot de passe
                </label>
                <div className="relative">
                  <input 
                    type="password" 
                    id="password" 
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`block w-full px-4 py-3 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500`}
                    placeholder="Entrez votre mot de passe"
                    disabled={isLoading}
                  />
                  {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Se souvenir de moi
                  </label>
                </div>
                <div className="text-sm">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="font-medium text-green-600 hover:text-green-500"
                    style={{ color: '#8EB859' }}
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
              </div>

              {errors.form && (
                <div className={`p-3 rounded-md ${errors.form.includes('réussie') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  <p className="text-sm">{errors.form}</p>
                </div>
              )}

              <div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition duration-150 ease-in-out"
                  style={{ backgroundColor: '#8EB859', borderColor: '#8EB859' }}
                >
                  {isLoading ? 'Connexion en cours...' : 'Se connecter'}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Nouveau ? <button onClick={handleCreateAccount} className="font-medium hover:text-green-500" style={{ color: '#8EB859' }}>Créer un compte</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
