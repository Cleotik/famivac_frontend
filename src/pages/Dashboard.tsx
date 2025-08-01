import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import HeaderBanner from './HeaderBanner';

// Styles pour la police Montserrat
const montserratStyle = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');
`;

// Données simulées pour les statistiques
const statsData = {
  salariesConnectes: 12,
  enfantsAccueillis: 423,
  famillesActives: 187
};

// Données simulées pour les événements du calendrier
const calendarEvents = [
  {
    id: 1,
    date: "Aujourd'hui",
    events: [
      {
        time: "10:00",
        title: "Réunion équipe",
        category: "Coordination",
        color: "#8EB859"
      },
      {
        time: "13:20",
        title: "Appel familles",
        category: "Suivi",
        color: "#9A8A7B"
      }
    ]
  },
  {
    id: 2,
    date: "Demain",
    events: [
      {
        time: "10:00",
        title: "Préparation séjour",
        category: "Organisation",
        color: "#617B3D"
      },
      {
        time: "13:20",
        title: "Entretien accompagnateurs",
        category: "Recrutement",
        color: "#8EB859"
      },
      {
        time: "15:00",
        title: "Point hebdomadaire",
        category: "Réunion",
        color: "#9A8A7B"
      }
    ]
  }
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState<string>('');
  const userString = localStorage.getItem('user');
  let firstName = 'Utilisateur';
  let isAdmin = false;

  // Ajouter la police Montserrat au chargement de la page
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = montserratStyle;
    document.head.appendChild(style);
    
    // Formater la date actuelle
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    };
    setCurrentDate(now.toLocaleDateString('fr-FR', options));
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (userString) {
    try {
      const userData = JSON.parse(userString);
      // Utiliser le prénom de l'utilisateur s'il existe
      firstName = userData.firstName || userData.prenom || firstName;
      // Vérifier si l'utilisateur est admin
      isAdmin = userData.isAdmin || userData.role === 'admin' || false;
    } catch (error) {
      console.error('Erreur lors de la lecture des informations utilisateur:', error);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
    window.location.reload();
  };

  const handleAddEvent = () => {
    // Logique pour ajouter un événement au calendrier
    console.log('Ajouter un événement au calendrier');
    // Rediriger vers la page de création d'événement ou ouvrir une modal
    // navigate('/calendar/add-event');
  };

  return (
    <div className="flex h-screen bg-gray-50" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      {/* Sidebar avec prénom et statut admin */}
      <Sidebar firstName={firstName} isAdmin={isAdmin} handleLogout={handleLogout} />

      {/* Zone de contenu principal - sans marge/padding en haut pour éviter l'écart */}
      <div className="flex-1 flex flex-col ml-64" style={{ padding: 0, margin: 0 }}>
        {/* Bandeau Supérieur avec photo3.png - sans marge/padding */}
        <HeaderBanner />

        {/* Contenu du Tableau de Bord */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* En-tête du Dashboard avec prénom */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">
                Bonjour, {firstName}
              </h1>
              <p className="text-gray-600">
                Aujourd'hui, nous sommes le {currentDate}
              </p>
            </div>

            {/* Statistiques principales */}
            <div className="mb-10">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Statistiques</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Statistique 1: Salariés connectés */}
                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: '#8EB859' }}>
                    Salariés connectés
                  </h3>
                  <div className="flex items-center">
                    <span className="text-4xl font-bold text-gray-800">{statsData.salariesConnectes}</span>
                  </div>
                </div>
                
                {/* Statistique 2: Enfants accueillis */}
                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: '#9A8A7B' }}>
                    Enfants accueillis
                  </h3>
                  <div className="flex items-center">
                    <span className="text-4xl font-bold text-gray-800">{statsData.enfantsAccueillis}</span>
                  </div>
                </div>
                
                {/* Statistique 3: Familles actives */}
                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: '#617B3D' }}>
                    Familles actives
                  </h3>
                  <div className="flex items-center">
                    <span className="text-4xl font-bold text-gray-800">{statsData.famillesActives}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendrier avec bouton d'ajout pour admin */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Calendrier</h2>
                {/* Bouton d'ajout d'événement visible uniquement pour les administrateurs */}
                {isAdmin && (
                  <button 
                    onClick={handleAddEvent}
                    className="px-4 py-2 rounded-lg text-white font-medium transition-colors duration-200"
                    style={{ backgroundColor: '#8EB859' }}
                  >
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                      Ajouter un événement
                    </div>
                  </button>
                )}
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5">
                {calendarEvents.map(day => (
                  <div key={day.id} className="mb-6 last:mb-0">
                    <h3 className="font-medium text-gray-800 mb-3">{day.date}</h3>
                    {day.events.map((event, index) => (
                      <div key={index} className="flex items-center mb-4 last:mb-0">
                        <div className="w-16 text-right mr-4">
                          <span className="text-sm font-medium text-gray-600">{event.time}</span>
                        </div>
                        <div 
                          className="w-1 h-16 rounded-full mr-4"
                          style={{ backgroundColor: event.color }}
                        ></div>
                        <div>
                          <h4 className="font-medium text-gray-800">{event.title}</h4>
                          <p className="text-sm text-gray-600">{event.category}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
