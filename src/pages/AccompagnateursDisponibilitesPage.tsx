import React, { useState, useEffect } from 'react';

interface Accompagnateur {
  id: number;
  nom: string;
  prenom: string;
  disponibilites: {
    debut: string;
    fin: string;
  }[];
}

const AccompagnateursDisponibilitesPage: React.FC = () => {
  // État pour stocker les données des accompagnateurs
  const [accompagnateurs, setAccompagnateurs] = useState<Accompagnateur[]>([
    {
      id: 1,
      nom: "Balde",
      prenom: "Joël",
      disponibilites: [{ debut: "2024-01-09", fin: "2024-09-30" }]
    },
    {
      id: 2,
      nom: "Amara",
      prenom: "Youssef",
      disponibilites: [{ debut: "2024-01-09", fin: "2024-09-15" }]
    },
    {
      id: 3,
      nom: "Patry",
      prenom: "Karine",
      disponibilites: [{ debut: "2024-01-09", fin: "2024-09-23" }]
    },
    {
      id: 4,
      nom: "Ternois",
      prenom: "Jérôme",
      disponibilites: [{ debut: "2024-01-09", fin: "2024-09-30" }]
    },
    {
      id: 5,
      nom: "Venet",
      prenom: "Mathis",
      disponibilites: [{ debut: "2024-11-09", fin: "2024-09-30" }]
    }
  ]);

  // État pour le formulaire d'ajout/modification de disponibilité
  const [showForm, setShowForm] = useState(false);
  const [selectedAccompagnateur, setSelectedAccompagnateur] = useState<Accompagnateur | null>(null);
  const [formData, setFormData] = useState({
    accompagnateurId: 0,
    debut: '',
    fin: ''
  });

  // État pour la vue calendrier
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');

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

  // Fonction pour vérifier si une date est dans une plage de disponibilité
  const isDateInRange = (date: Date, debut: string, fin: string) => {
    const startDate = new Date(debut);
    const endDate = new Date(fin);
    return date >= startDate && date <= endDate;
  };

  // Fonction pour vérifier si un accompagnateur est disponible à une date donnée
  const isAccompagnateurAvailable = (accompagnateur: Accompagnateur, date: Date) => {
    return accompagnateur.disponibilites.some(dispo => 
      isDateInRange(date, dispo.debut, dispo.fin)
    );
  };

  // Gestionnaire pour ouvrir le formulaire de modification
  const handleModifier = (accompagnateur: Accompagnateur) => {
    setSelectedAccompagnateur(accompagnateur);
    if (accompagnateur.disponibilites.length > 0) {
      const dispo = accompagnateur.disponibilites[0];
      setFormData({
        accompagnateurId: accompagnateur.id,
        debut: dispo.debut,
        fin: dispo.fin
      });
    } else {
      setFormData({
        accompagnateurId: accompagnateur.id,
        debut: '',
        fin: ''
      });
    }
    setShowForm(true);
  };

  // Gestionnaire pour le changement des champs du formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Gestionnaire pour la soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedAccompagnateur) {
      // Mise à jour d'une disponibilité existante
      setAccompagnateurs(prev => 
        prev.map(acc => {
          if (acc.id === selectedAccompagnateur.id) {
            return {
              ...acc,
              disponibilites: [
                { debut: formData.debut, fin: formData.fin }
              ]
            };
          }
          return acc;
        })
      );
    }
    
    setShowForm(false);
    setSelectedAccompagnateur(null);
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

  // Génération du diagramme de Gantt pour un accompagnateur
  const renderGanttChart = (accompagnateur: Accompagnateur) => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDayOfMonth = getFirstDayOfMonth(currentDate);
    const lastDayOfMonth = getLastDayOfMonth(currentDate);
    
    const days = [];
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const isAvailable = isAccompagnateurAvailable(accompagnateur, date);
      
      days.push(
        <div 
          key={`day-${accompagnateur.id}-${i}`} 
          className={`flex-shrink-0 w-10 h-8 border-r border-gray-200 ${
            isAvailable ? 'bg-green-100' : 'bg-red-100'
          }`}
          title={isAvailable ? 'Disponible' : 'Indisponible'}
        />
      );
    }
    
    return (
      <div className="flex overflow-x-auto">
        {days}
      </div>
    );
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold">Accompagnateurs</h1>
          <span className="text-gray-500">Disponibilités</span>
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
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Grouper
          </button>
        </div>
      </div>

      {/* Diagramme de Gantt */}
      <div className="bg-white rounded shadow p-4 mb-6 overflow-x-auto">
        <h3 className="text-lg font-medium mb-4">Diagramme de disponibilités</h3>
        
        {/* En-têtes des jours */}
        <div className="flex mb-2 pl-40">
          {renderDayHeaders()}
        </div>
        
        {/* Lignes des accompagnateurs */}
        {accompagnateurs.map(accompagnateur => (
          <div key={accompagnateur.id} className="flex mb-4">
            <div className="w-40 pr-4 flex items-center">
              <span className="font-medium">{accompagnateur.prenom} {accompagnateur.nom}</span>
            </div>
            {renderGanttChart(accompagnateur)}
          </div>
        ))}
        
        {/* Légende */}
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-100 mr-2"></div>
            <span className="text-sm">Disponible</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-100 mr-2"></div>
            <span className="text-sm">Indisponible</span>
          </div>
        </div>
      </div>

      {/* Liste des disponibilités */}
      <div className="bg-white rounded shadow p-4">
        <h3 className="text-lg font-medium mb-4">Disponibilités des accompagnateurs</h3>
        <div className="space-y-4">
          {accompagnateurs.map(acc => (
            <div key={acc.id} className="border-b pb-2">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">{acc.prenom} {acc.nom}</span>
                <button
                  onClick={() => handleModifier(acc)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Modifier
                </button>
              </div>
              {acc.disponibilites.length > 0 ? (
                acc.disponibilites.map((dispo, index) => (
                  <div key={index} className="bg-blue-50 p-2 rounded text-sm">
                    <div className="flex justify-between">
                      <span>Du {formatDate(dispo.debut)} au {formatDate(dispo.fin)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-sm italic">Aucune disponibilité enregistrée</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Formulaire de modification */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              {selectedAccompagnateur && `Modifier la disponibilité de ${selectedAccompagnateur.prenom} ${selectedAccompagnateur.nom}`}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="debut" className="block text-sm font-medium text-gray-700 mb-1">
                  Date de début
                </label>
                <input
                  type="date"
                  id="debut"
                  name="debut"
                  value={formData.debut}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="fin" className="block text-sm font-medium text-gray-700 mb-1">
                  Date de fin
                </label>
                <input
                  type="date"
                  id="fin"
                  name="fin"
                  value={formData.fin}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccompagnateursDisponibilitesPage;
