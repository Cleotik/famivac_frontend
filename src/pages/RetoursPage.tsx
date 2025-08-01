import React, { useState, useEffect } from 'react';

interface Retour {
  id: number;
  label: string;
  dateHeureDepart: string;
  dateHeureArrivee: string;
  accompagnateur: string;
  gareOrigine: string;
  gareDestination: string;
}

const RetoursPage: React.FC = () => {
  // État pour la semaine actuelle
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
    const today = new Date();
    const day = today.getDay(); // 0 = dimanche, 1 = lundi, ...
    // Si on est dimanche (0), on prend le lundi précédent (-6), sinon on recule jusqu'au lundi de la semaine
    const diff = day === 0 ? -6 : 1 - day;
    today.setDate(today.getDate() + diff);
    return today;
  });

  // Générer les dates de la semaine
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart);
    date.setDate(date.getDate() + i);
    return date;
  });

  // Heures de la journée (de 7h à 22h)
  const hours = Array.from({ length: 16 }, (_, i) => i + 7);

  // Données factices pour les retours
  const [retours, setRetours] = useState<Retour[]>([
    {
      id: 1,
      label: 'Timot',
      dateHeureDepart: '2024-09-22T15:00:00',
      dateHeureArrivee: '2024-09-22T19:30:00',
      accompagnateur: 'Mathis Vernet',
      gareOrigine: 'Abbeville',
      gareDestination: 'Gare de l\'Est'
    },
    {
      id: 2,
      label: 'Camara',
      dateHeureDepart: '2024-09-20T14:30:00',
      dateHeureArrivee: '2024-09-20T18:45:00',
      accompagnateur: 'Joël Balot',
      gareOrigine: 'Rennes',
      gareDestination: 'Gare Montparnasse'
    }
  ]);

  // Fonction pour naviguer à la semaine précédente
  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  // Fonction pour naviguer à la semaine suivante
  const goToNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  // Fonction pour aller à aujourd'hui
  const goToToday = () => {
    const today = new Date();
    const day = today.getDay();
    const diff = day === 0 ? -6 : 1 - day; // Ajuster pour commencer la semaine le lundi
    today.setDate(today.getDate() + diff);
    setCurrentWeekStart(today);
  };

  // Formater la date pour l'affichage (jour et mois)
  const formatDate = (date: Date): string => {
    return date.getDate().toString();
  };

  // Formater le jour de la semaine
  const formatDayOfWeek = (date: Date): string => {
    const days = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
    return days[date.getDay()];
  };

  // Formater l'heure pour l'affichage
  const formatHour = (hour: number): string => {
    return `${hour}:00`;
  };

  // Vérifier si un retour est à une date et heure spécifique
  const getRetourAtDateAndHour = (date: Date, hour: number): Retour | null => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    
    return retours.find(retour => {
      const retourDate = new Date(retour.dateHeureDepart);
      return (
        retourDate.getFullYear() === year &&
        retourDate.getMonth() === month &&
        retourDate.getDate() === day &&
        retourDate.getHours() === hour
      );
    }) || null;
  };

  // Formater la plage d'heures pour l'affichage
  const formatTimeRange = (start: string, end: string): string => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return `${startDate.getHours()}:${startDate.getMinutes().toString().padStart(2, '0')} - ${endDate.getHours()}:${endDate.getMinutes().toString().padStart(2, '0')}`;
  };

  // Obtenir la plage de dates pour l'affichage dans l'en-tête
  const getDateRangeDisplay = (): string => {
    const endDate = new Date(currentWeekStart);
    endDate.setDate(endDate.getDate() + 6);
    
    const startDay = currentWeekStart.getDate();
    const startMonth = currentWeekStart.getMonth() + 1;
    const startYear = currentWeekStart.getFullYear();
    
    const endDay = endDate.getDate();
    const endMonth = endDate.getMonth() + 1;
    const endYear = endDate.getFullYear();
    
    return `${startDay} sept. - ${endDay} sept. ${endYear}`;
  };

  return (
    <div className="container mx-auto p-4">
      {/* En-tête avec onglets */}
      <div className="flex items-center mb-4 border-b border-gray-200">
        <div className="flex space-x-4">
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800">Voyages</button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800">Départs</button>
          <button className="px-4 py-2 text-gray-800 border-b-2 border-gray-800 font-medium">Retours</button>
        </div>
        <div className="ml-auto flex space-x-2">
          <button className="px-3 py-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
            Filtre
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
            Trier
          </button>
          <button className="p-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Contrôles de navigation du calendrier */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">
          {getDateRangeDisplay()}
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={goToPreviousWeek}
            className="p-1 rounded-full hover:bg-gray-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={goToNextWeek}
            className="p-1 rounded-full hover:bg-gray-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button 
            onClick={goToToday}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            Aujourd'hui
          </button>
          <div className="relative">
            <select className="appearance-none px-3 py-1 pr-8 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm">
              <option>Semaine</option>
              <option>Mois</option>
              <option>Jour</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </div>
          </div>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm">
            Voir les dossiers (18 départs/retours non programmés)
          </button>
        </div>
      </div>

      {/* Grille du calendrier */}
      <div className="bg-white shadow-md rounded overflow-x-auto">
        <div className="min-w-max">
          {/* En-tête des jours */}
          <div className="grid grid-cols-8 border-b">
            <div className="p-2 border-r bg-gray-50"></div>
            {weekDates.map((date, index) => (
              <div key={index} className="p-2 text-center border-r bg-gray-50">
                <div className="text-xs text-gray-500">{formatDayOfWeek(date)}</div>
                <div className="font-semibold">{formatDate(date)}</div>
              </div>
            ))}
          </div>
          
          {/* Grille des heures */}
          <div className="relative">
            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-8 border-b">
                <div className="p-2 border-r text-xs text-gray-500 text-right pr-3 w-16">
                  {formatHour(hour)}
                </div>
                {weekDates.map((date, dateIndex) => {
                  const retour = getRetourAtDateAndHour(date, hour);
                  return (
                    <div 
                      key={`${hour}-${dateIndex}`} 
                      className="p-1 border-r min-h-[40px] relative"
                    >
                      {retour && (
                        <div className="absolute inset-1 bg-blue-50 border border-blue-200 rounded p-2 shadow-sm">
                          <div className="text-sm font-medium">{retour.label}</div>
                          <div className="text-xs text-gray-500">
                            {formatTimeRange(retour.dateHeureDepart, retour.dateHeureArrivee)}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            {retour.gareOrigine} → {retour.gareDestination}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetoursPage;
