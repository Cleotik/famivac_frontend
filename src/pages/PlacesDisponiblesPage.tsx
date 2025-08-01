import React, { useState, useEffect } from 'react';

interface Famille {
  id: number;
  nom: string;
  capaciteMax: number;
  placesOccupees: {
    debut: string;
    fin: string;
    nombreEnfants: number;
  }[];
}

const PlacesDisponiblesPage: React.FC = () => {
  // État pour stocker les données des familles
  const [familles, setFamilles] = useState<Famille[]>([
    {
      id: 1,
      nom: "Famille Dupont",
      capaciteMax: 3,
      placesOccupees: [
        { debut: "2024-06-01", fin: "2024-06-15", nombreEnfants: 2 },
        { debut: "2024-07-10", fin: "2024-07-25", nombreEnfants: 3 },
        { debut: "2024-08-05", fin: "2024-08-20", nombreEnfants: 1 }
      ]
    },
    {
      id: 2,
      nom: "Famille Martin",
      capaciteMax: 2,
      placesOccupees: [
        { debut: "2024-06-15", fin: "2024-06-30", nombreEnfants: 1 },
        { debut: "2024-07-20", fin: "2024-08-10", nombreEnfants: 2 }
      ]
    },
    {
      id: 3,
      nom: "Famille Bernard",
      capaciteMax: 4,
      placesOccupees: [
        { debut: "2024-06-05", fin: "2024-06-20", nombreEnfants: 3 },
        { debut: "2024-07-01", fin: "2024-07-15", nombreEnfants: 2 },
        { debut: "2024-08-15", fin: "2024-08-30", nombreEnfants: 4 }
      ]
    },
    {
      id: 4,
      nom: "Famille Petit",
      capaciteMax: 2,
      placesOccupees: [
        { debut: "2024-06-10", fin: "2024-06-25", nombreEnfants: 1 },
        { debut: "2024-07-15", fin: "2024-07-30", nombreEnfants: 2 }
      ]
    },
    {
      id: 5,
      nom: "Famille Moreau",
      capaciteMax: 3,
      placesOccupees: [
        { debut: "2024-06-20", fin: "2024-07-05", nombreEnfants: 2 },
        { debut: "2024-08-01", fin: "2024-08-15", nombreEnfants: 3 }
      ]
    }
  ]);

  // État pour la vue calendrier
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [selectedPeriod, setSelectedPeriod] = useState<'juin' | 'juillet' | 'aout'>('juin');

  // Fonction pour obtenir le nombre total de places disponibles à une date donnée
  const getTotalPlacesDisponibles = (date: Date) => {
    let totalCapacite = 0;
    let totalOccupe = 0;

    familles.forEach(famille => {
      totalCapacite += famille.capaciteMax;
      
      famille.placesOccupees.forEach(occupation => {
        const debutDate = new Date(occupation.debut);
        const finDate = new Date(occupation.fin);
        
        if (date >= debutDate && date <= finDate) {
          totalOccupe += occupation.nombreEnfants;
        }
      });
    });

    return totalCapacite - totalOccupe;
  };

  // Fonction pour obtenir le nombre de places disponibles pour une famille à une date donnée
  const getPlacesDisponiblesFamille = (famille: Famille, date: Date) => {
    let placesOccupees = 0;
    
    famille.placesOccupees.forEach(occupation => {
      const debutDate = new Date(occupation.debut);
      const finDate = new Date(occupation.fin);
      
      if (date >= debutDate && date <= finDate) {
        placesOccupees += occupation.nombreEnfants;
      }
    });

    return famille.capaciteMax - placesOccupees;
  };

  // Fonction pour obtenir la couleur en fonction du taux d'occupation
  const getColorByOccupationRate = (placesDisponibles: number, capaciteMax: number) => {
    const tauxOccupation = (capaciteMax - placesDisponibles) / capaciteMax;
    
    if (tauxOccupation === 1) return 'bg-red-500'; // Complet
    if (tauxOccupation >= 0.75) return 'bg-orange-400'; // Presque complet
    if (tauxOccupation >= 0.5) return 'bg-yellow-300'; // Moyennement occupé
    if (tauxOccupation > 0) return 'bg-green-300'; // Peu occupé
    return 'bg-green-100'; // Vide
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  // Fonction pour obtenir le premier jour du mois
  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  };

  // Fonction pour obtenir le dernier jour du mois
  const getLastDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
  };

  // Fonction pour obtenir le nombre de jours dans le mois
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  // Fonction pour obtenir le nom du mois
  const getMonthName = (date: Date) => {
    return date.toLocaleString('fr-FR', { month: 'long' });
  };

  // Fonction pour naviguer entre les mois
  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  // Fonction pour aller à aujourd'hui
  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Fonction pour changer la période sélectionnée
  const handlePeriodChange = (period: 'juin' | 'juillet' | 'aout') => {
    setSelectedPeriod(period);
    
    // Définir le mois correspondant
    const year = new Date().getFullYear();
    let month;
    
    switch (period) {
      case 'juin':
        month = 5; // Juin (0-indexed)
        break;
      case 'juillet':
        month = 6; // Juillet
        break;
      case 'aout':
        month = 7; // Août
        break;
    }
    
    setCurrentDate(new Date(year, month, 1));
  };

  // Génération des en-têtes de colonnes (jours du mois)
  const renderDayHeaders = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const headers = [];
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const dayName = date.toLocaleString('fr-FR', { weekday: 'short' });
      
      headers.push(
        <div key={`header-${i}`} className="flex-shrink-0 w-10 text-center">
          <div className="text-xs font-medium text-gray-500">{dayName}</div>
          <div className="text-sm font-semibold">{i}</div>
        </div>
      );
    }
    
    return headers;
  };

  // Génération du diagramme de Gantt pour une famille
  const renderGanttChart = (famille: Famille) => {
    const daysInMonth = getDaysInMonth(currentDate);
    const days = [];
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const placesDisponibles = getPlacesDisponiblesFamille(famille, date);
      const colorClass = getColorByOccupationRate(placesDisponibles, famille.capaciteMax);
      
      days.push(
        <div 
          key={`day-${famille.id}-${i}`} 
          className={`flex-shrink-0 w-10 h-8 border-r border-gray-200 ${colorClass} flex items-center justify-center`}
          title={`${placesDisponibles} place(s) disponible(s) sur ${famille.capaciteMax}`}
        >
          {placesDisponibles}
        </div>
      );
    }
    
    return (
      <div className="flex overflow-x-auto">
        {days}
      </div>
    );
  };

  // Calcul des statistiques globales
  const calculateGlobalStats = () => {
    const today = new Date();
    const nextMonth = new Date(today);
    nextMonth.setMonth(today.getMonth() + 1);
    
    const placesDispoToday = getTotalPlacesDisponibles(today);
    const placesDispoNextMonth = getTotalPlacesDisponibles(nextMonth);
    
    let totalCapacite = 0;
    familles.forEach(famille => {
      totalCapacite += famille.capaciteMax;
    });
    
    return {
      totalCapacite,
      placesDispoToday,
      placesDispoNextMonth,
      tauxOccupationToday: ((totalCapacite - placesDispoToday) / totalCapacite) * 100
    };
  };

  const globalStats = calculateGlobalStats();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Places disponibles</h1>
      
      {/* Tableau de bord synthétique */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-medium text-gray-700 mb-2">Capacité totale</h3>
          <p className="text-3xl font-bold text-blue-600">{globalStats.totalCapacite} places</p>
          <p className="text-sm text-gray-500">Toutes familles confondues</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-medium text-gray-700 mb-2">Places disponibles aujourd'hui</h3>
          <p className="text-3xl font-bold text-green-600">{globalStats.placesDispoToday} places</p>
          <p className="text-sm text-gray-500">Taux d'occupation: {globalStats.tauxOccupationToday.toFixed(1)}%</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-medium text-gray-700 mb-2">Places disponibles mois prochain</h3>
          <p className="text-3xl font-bold text-purple-600">{globalStats.placesDispoNextMonth} places</p>
          <p className="text-sm text-gray-500">Prévision pour le mois suivant</p>
        </div>
      </div>
      
      {/* Sélecteur de période */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h3 className="text-lg font-medium mb-4">Sélectionner une période</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => handlePeriodChange('juin')}
            className={`px-4 py-2 rounded-md ${selectedPeriod === 'juin' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          >
            Juin 2024
          </button>
          <button
            onClick={() => handlePeriodChange('juillet')}
            className={`px-4 py-2 rounded-md ${selectedPeriod === 'juillet' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          >
            Juillet 2024
          </button>
          <button
            onClick={() => handlePeriodChange('aout')}
            className={`px-4 py-2 rounded-md ${selectedPeriod === 'aout' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          >
            Août 2024
          </button>
        </div>
      </div>
      
      {/* Contrôles du calendrier */}
      <div className="flex items-center justify-between mb-4 bg-white p-3 rounded shadow">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-1 rounded hover:bg-gray-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-1 rounded hover:bg-gray-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={goToToday}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
          >
            Aujourd'hui
          </button>
          <span className="text-lg font-medium">
            {getMonthName(currentDate)} {currentDate.getFullYear()}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as 'month' | 'week')}
            className="px-3 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="month">Mois</option>
            <option value="week">Semaine</option>
          </select>
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
            Filtre
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            Trier
          </button>
        </div>
      </div>

      {/* Diagramme de Gantt */}
      <div className="bg-white rounded shadow p-4 mb-6 overflow-x-auto">
        <h3 className="text-lg font-medium mb-4">Disponibilités par famille</h3>
        
        {/* En-têtes des jours */}
        <div className="flex mb-2 pl-40">
          {renderDayHeaders()}
        </div>
        
        {/* Lignes des familles */}
        {familles.map(famille => (
          <div key={famille.id} className="flex mb-4">
            <div className="w-40 pr-4 flex items-center justify-between">
              <span className="font-medium">{famille.nom}</span>
              <span className="text-sm text-gray-500">({famille.capaciteMax} max)</span>
            </div>
            {renderGanttChart(famille)}
          </div>
        ))}
        
        {/* Légende */}
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 mr-2"></div>
            <span className="text-sm">Complet</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-orange-400 mr-2"></div>
            <span className="text-sm">Presque complet</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-300 mr-2"></div>
            <span className="text-sm">Moyennement occupé</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-300 mr-2"></div>
            <span className="text-sm">Peu occupé</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-100 mr-2"></div>
            <span className="text-sm">Vide</span>
          </div>
        </div>
      </div>

      {/* Tableau détaillé des places disponibles */}
      <div className="bg-white rounded shadow p-4">
        <h3 className="text-lg font-medium mb-4">Détail des places disponibles par famille</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Famille
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacité max
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Places occupées aujourd'hui
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Places disponibles aujourd'hui
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Taux d'occupation
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Périodes d'occupation
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {familles.map(famille => {
                const today = new Date();
                const placesDisponibles = getPlacesDisponiblesFamille(famille, today);
                const placesOccupees = famille.capaciteMax - placesDisponibles;
                const tauxOccupation = (placesOccupees / famille.capaciteMax) * 100;
                
                return (
                  <tr key={famille.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{famille.nom}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900">{famille.capaciteMax}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900">{placesOccupees}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900">{placesDisponibles}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${
                              tauxOccupation === 100 ? 'bg-red-500' :
                              tauxOccupation >= 75 ? 'bg-orange-400' :
                              tauxOccupation >= 50 ? 'bg-yellow-300' :
                              tauxOccupation > 0 ? 'bg-green-300' : 'bg-green-100'
                            }`}
                            style={{ width: `${tauxOccupation}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 text-sm text-gray-700">{tauxOccupation.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {famille.placesOccupees.map((occupation, index) => (
                          <div key={index} className="mb-1">
                            {formatDate(occupation.debut)} - {formatDate(occupation.fin)}: {occupation.nombreEnfants} enfant(s)
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlacesDisponiblesPage;
