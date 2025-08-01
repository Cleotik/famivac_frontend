import React, { useState } from 'react';

interface Voyage {
  id: number;
  label: string;
  dateInscription: string;
  statutInscription: 'Acceptée' | 'Refusée' | 'En attente';
  familleAccueil: string;
  modeTransport: string;
  gareOrigine: string;
  gareVacances: string;
  accompagnateurAller: string;
  dateHeureAllerDepart: string;
  dateHeureAllerArrivee: string;
  accompagnateurRetour: string;
  dateHeureRetourDepart: string;
  dateHeureRetourArrivee: string;
  titreTransportAller: string;
  titreTransportRetour: string;
  coutVoyage: number;
}

const VoyagesPage: React.FC = () => {
  // Données factices pour les voyages (limitées à quelques exemples)
  const [voyages, setVoyages] = useState<Voyage[]>([
    {
      id: 1,
      label: 'Diongue Médoune',
      dateInscription: '2024-01-15',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare d\'Austerlitz',
      gareVacances: '',
      accompagnateurAller: 'Jérôme Ternus',
      dateHeureAllerDepart: '2024-06-15 04:00',
      dateHeureAllerArrivee: '2024-06-15 10:30',
      accompagnateurRetour: 'Joël Balot',
      dateHeureRetourDepart: '2024-06-22 05:30',
      dateHeureRetourArrivee: '2024-06-22 09:30',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 2,
      label: 'Rigot',
      dateInscription: '2024-02-24',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare de l\'Est',
      gareVacances: '',
      accompagnateurAller: 'Joël Balot',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '2024-06-22 01:30',
      dateHeureRetourArrivee: '2024-06-22 03:45',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 3,
      label: 'Camara',
      dateInscription: '2024-01-17',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare du Nord',
      gareVacances: '',
      accompagnateurAller: 'Jérôme Ternus',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 4,
      label: 'Robuchon',
      dateInscription: '2024-04-07',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare de l\'Est',
      gareVacances: '',
      accompagnateurAller: 'Jérôme Ternus',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 5,
      label: 'Roselmack',
      dateInscription: '2024-01-17',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare Montparnasse',
      gareVacances: '',
      accompagnateurAller: 'Mathis Vernet',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 6,
      label: 'Telie',
      dateInscription: '2024-04-07',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare Montparnasse',
      gareVacances: '',
      accompagnateurAller: 'Youssef Assora',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 7,
      label: 'Mingot',
      dateInscription: '2024-01-08',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare d\'Austerlitz',
      gareVacances: '',
      accompagnateurAller: 'Karine Petry',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 8,
      label: 'Meunier',
      dateInscription: '2024-11-08',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare de Lyon',
      gareVacances: '',
      accompagnateurAller: 'Joël Balot',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 9,
      label: 'Dumont',
      dateInscription: '2024-05-08',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare Montparnasse',
      gareVacances: '',
      accompagnateurAller: 'Mathis Vernet',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 10,
      label: 'Cleotik',
      dateInscription: '2024-06-09',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare de l\'Est',
      gareVacances: '',
      accompagnateurAller: 'Joël Balot',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 11,
      label: 'Ngauv',
      dateInscription: '2024-09-09',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare Montparnasse',
      gareVacances: '',
      accompagnateurAller: 'Jérôme Ternus',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 12,
      label: 'Bezini',
      dateInscription: '2024-10-09',
      statutInscription: 'Acceptée',
      familleAccueil: '',
      modeTransport: '',
      gareOrigine: 'Gare du Nord',
      gareVacances: '',
      accompagnateurAller: 'Jérôme Ternus',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 13,
      label: 'Timot',
      dateInscription: '',
      statutInscription: 'En attente',
      familleAccueil: '',
      modeTransport: 'Train',
      gareOrigine: 'Gare de l\'Est',
      gareVacances: '',
      accompagnateurAller: 'Joël Balot',
      dateHeureAllerDepart: '2024-06-21 11:07',
      dateHeureAllerArrivee: '2024-06-21 15:00',
      accompagnateurRetour: 'Mathis Vernet',
      dateHeureRetourDepart: '2024-06-30 11:08',
      dateHeureRetourArrivee: '2024-06-30 16:30',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    },
    {
      id: 14,
      label: 'Solange Testo',
      dateInscription: '',
      statutInscription: 'Acceptée',
      familleAccueil: 'Jean Bengigliol',
      modeTransport: 'Abbeville',
      gareOrigine: '',
      gareVacances: '',
      accompagnateurAller: '',
      dateHeureAllerDepart: '',
      dateHeureAllerArrivee: '',
      accompagnateurRetour: '',
      dateHeureRetourDepart: '',
      dateHeureRetourArrivee: '',
      titreTransportAller: '',
      titreTransportRetour: '',
      coutVoyage: 0
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingVoyage, setEditingVoyage] = useState<Voyage | null>(null);
  const [inscripteurFilter, setInscripteurFilter] = useState<string>('');
  const [accompagnateurFilter, setAccompagnateurFilter] = useState<string>('');
  const [suiviFilter, setSuiviFilter] = useState<string>('');

  // Formulaire pour ajouter/modifier un voyage
  const [formData, setFormData] = useState<Omit<Voyage, 'id'>>({
    label: '',
    dateInscription: '',
    statutInscription: 'En attente',
    familleAccueil: '',
    modeTransport: '',
    gareOrigine: '',
    gareVacances: '',
    accompagnateurAller: '',
    dateHeureAllerDepart: '',
    dateHeureAllerArrivee: '',
    accompagnateurRetour: '',
    dateHeureRetourDepart: '',
    dateHeureRetourArrivee: '',
    titreTransportAller: '',
    titreTransportRetour: '',
    coutVoyage: 0
  });

  // Gestion de l'affichage du formulaire
  const handleShowForm = (voyage?: Voyage) => {
    if (voyage) {
      setFormData({
        label: voyage.label,
        dateInscription: voyage.dateInscription,
        statutInscription: voyage.statutInscription,
        familleAccueil: voyage.familleAccueil,
        modeTransport: voyage.modeTransport,
        gareOrigine: voyage.gareOrigine,
        gareVacances: voyage.gareVacances,
        accompagnateurAller: voyage.accompagnateurAller,
        dateHeureAllerDepart: voyage.dateHeureAllerDepart,
        dateHeureAllerArrivee: voyage.dateHeureAllerArrivee,
        accompagnateurRetour: voyage.accompagnateurRetour,
        dateHeureRetourDepart: voyage.dateHeureRetourDepart,
        dateHeureRetourArrivee: voyage.dateHeureRetourArrivee,
        titreTransportAller: voyage.titreTransportAller,
        titreTransportRetour: voyage.titreTransportRetour,
        coutVoyage: voyage.coutVoyage
      });
      setEditingVoyage(voyage);
    } else {
      setFormData({
        label: '',
        dateInscription: '',
        statutInscription: 'En attente',
        familleAccueil: '',
        modeTransport: '',
        gareOrigine: '',
        gareVacances: '',
        accompagnateurAller: '',
        dateHeureAllerDepart: '',
        dateHeureAllerArrivee: '',
        accompagnateurRetour: '',
        dateHeureRetourDepart: '',
        dateHeureRetourArrivee: '',
        titreTransportAller: '',
        titreTransportRetour: '',
        coutVoyage: 0
      });
      setEditingVoyage(null);
    }
    setShowForm(true);
  };

  // Gestion des changements dans le formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (name === 'coutVoyage') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingVoyage) {
      // Modification
      setVoyages(prevVoyages =>
        prevVoyages.map(v => (v.id === editingVoyage.id ? { ...v, ...formData } : v))
      );
    } else {
      // Ajout
      setVoyages(prevVoyages => [
        ...prevVoyages,
        { 
          ...formData, 
          id: Date.now()
        } as Voyage
      ]);
    }
    
    setShowForm(false);
    setEditingVoyage(null);
  };

  // Suppression d'un voyage
  const handleDeleteVoyage = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce voyage ?')) {
      setVoyages(prevVoyages => prevVoyages.filter(v => v.id !== id));
    }
  };

  // Filtrage des voyages
  const filteredVoyages = voyages.filter(voyage => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      voyage.label.toLowerCase().includes(searchLower) ||
      voyage.gareOrigine.toLowerCase().includes(searchLower) ||
      voyage.accompagnateurAller.toLowerCase().includes(searchLower) ||
      voyage.accompagnateurRetour.toLowerCase().includes(searchLower);
    
    const matchesInscripteur = !inscripteurFilter || voyage.label.includes(inscripteurFilter);
    const matchesAccompagnateur = !accompagnateurFilter || 
      voyage.accompagnateurAller.includes(accompagnateurFilter);
    const matchesSuivi = !suiviFilter || voyage.statutInscription.includes(suiviFilter);
    
    return matchesSearch && matchesInscripteur && matchesAccompagnateur && matchesSuivi;
  });

  // Formatage de la date en format court (jour/mois/année)
  const formatDate = (dateString: string) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  // Formatage de la date et heure (jour/mois/année heure:minute)
  const formatDateTime = (dateTimeString: string) => {
    if (!dateTimeString) return '—';
    
    // Si le format est déjà "YYYY-MM-DD HH:MM"
    if (dateTimeString.includes(' ')) {
      const [datePart, timePart] = dateTimeString.split(' ');
      const date = new Date(datePart);
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${timePart}`;
    }
    
    // Si le format est "YYYY-MM-DD"
    const date = new Date(dateTimeString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  // Fonction pour obtenir la classe CSS du statut
  const getStatusClass = (statut: string) => {
    switch(statut) {
      case 'Acceptée': return 'bg-green-500 text-white';
      case 'Refusée': return 'bg-red-500 text-white';
      case 'En attente': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto p-4">
      {/* En-tête avec onglets */}
      <div className="flex items-center mb-4 border-b border-gray-200">
        <div className="flex space-x-4">
          <button className="px-4 py-2 text-gray-800 border-b-2 border-gray-800 font-medium">Voyages</button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800">Tableau de bord</button>
        </div>
      </div>

      {/* Filtres */}
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative">
          <select 
            value={inscripteurFilter}
            onChange={(e) => setInscripteurFilter(e.target.value)}
            className="appearance-none px-3 py-2 pr-8 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Inscripteur</option>
            <option value="Diongue">Diongue</option>
            <option value="Rigot">Rigot</option>
            <option value="Camara">Camara</option>
            <option value="Robuchon">Robuchon</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </div>
        </div>
        
        <div className="relative">
          <select 
            value={accompagnateurFilter}
            onChange={(e) => setAccompagnateurFilter(e.target.value)}
            className="appearance-none px-3 py-2 pr-8 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Accompagnateur (Aller)</option>
            <option value="Jérôme Ternus">Jérôme Ternus</option>
            <option value="Joël Balot">Joël Balot</option>
            <option value="Mathis Vernet">Mathis Vernet</option>
            <option value="Youssef Assora">Youssef Assora</option>
            <option value="Karine Petry">Karine Petry</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </div>
        </div>
        
        <div className="relative">
          <select 
            value={suiviFilter}
            onChange={(e) => setSuiviFilter(e.target.value)}
            className="appearance-none px-3 py-2 pr-8 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Suivi des inscriptions</option>
            <option value="Acceptée">Acceptée</option>
            <option value="Refusée">Refusée</option>
            <option value="En attente">En attente</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </div>
        </div>

        <div className="ml-auto flex space-x-2">
          <button className="px-3 py-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
            Grouper
          </button>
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
          <button
            onClick={() => handleShowForm()}
            className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded"
          >
            Ajouter dossier
          </button>
        </div>
      </div>

      {/* Formulaire intégré */}
      {showForm && (
        <div className="bg-white shadow-md rounded p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingVoyage ? 'Modifier le voyage' : 'Ajouter un voyage'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label htmlFor="label" className="block text-sm font-medium text-gray-700">Nom de l'enfant</label>
                <input type="text" name="label" id="label" value={formData.label} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateInscription" className="block text-sm font-medium text-gray-700">Date d'inscription</label>
                <input type="date" name="dateInscription" id="dateInscription" value={formData.dateInscription} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="statutInscription" className="block text-sm font-medium text-gray-700">Statut de l'inscription</label>
                <select name="statutInscription" id="statutInscription" value={formData.statutInscription} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="Acceptée">Acceptée</option>
                  <option value="Refusée">Refusée</option>
                  <option value="En attente">En attente</option>
                </select>
              </div>
              <div>
                <label htmlFor="familleAccueil" className="block text-sm font-medium text-gray-700">Famille d'accueil</label>
                <input type="text" name="familleAccueil" id="familleAccueil" value={formData.familleAccueil} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="modeTransport" className="block text-sm font-medium text-gray-700">Mode de transport</label>
                <input type="text" name="modeTransport" id="modeTransport" value={formData.modeTransport} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="gareOrigine" className="block text-sm font-medium text-gray-700">Gare d'origine</label>
                <select name="gareOrigine" id="gareOrigine" value={formData.gareOrigine} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="">Sélectionner une gare</option>
                  <option value="Gare du Nord">Gare du Nord</option>
                  <option value="Gare de l'Est">Gare de l'Est</option>
                  <option value="Gare de Lyon">Gare de Lyon</option>
                  <option value="Gare d'Austerlitz">Gare d'Austerlitz</option>
                  <option value="Gare Montparnasse">Gare Montparnasse</option>
                </select>
              </div>
              <div>
                <label htmlFor="gareVacances" className="block text-sm font-medium text-gray-700">Gare de vacances</label>
                <input type="text" name="gareVacances" id="gareVacances" value={formData.gareVacances} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="accompagnateurAller" className="block text-sm font-medium text-gray-700">Accompagnateur aller</label>
                <select name="accompagnateurAller" id="accompagnateurAller" value={formData.accompagnateurAller} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="">Sélectionner un accompagnateur</option>
                  <option value="Jérôme Ternus">Jérôme Ternus</option>
                  <option value="Joël Balot">Joël Balot</option>
                  <option value="Mathis Vernet">Mathis Vernet</option>
                  <option value="Youssef Assora">Youssef Assora</option>
                  <option value="Karine Petry">Karine Petry</option>
                </select>
              </div>
              <div>
                <label htmlFor="dateHeureAllerDepart" className="block text-sm font-medium text-gray-700">Date et heure départ - Aller</label>
                <input type="datetime-local" name="dateHeureAllerDepart" id="dateHeureAllerDepart" value={formData.dateHeureAllerDepart.replace(' ', 'T')} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateHeureAllerArrivee" className="block text-sm font-medium text-gray-700">Date et heure arrivée - Aller</label>
                <input type="datetime-local" name="dateHeureAllerArrivee" id="dateHeureAllerArrivee" value={formData.dateHeureAllerArrivee.replace(' ', 'T')} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="accompagnateurRetour" className="block text-sm font-medium text-gray-700">Accompagnateur retour</label>
                <select name="accompagnateurRetour" id="accompagnateurRetour" value={formData.accompagnateurRetour} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="">Sélectionner un accompagnateur</option>
                  <option value="Jérôme Ternus">Jérôme Ternus</option>
                  <option value="Joël Balot">Joël Balot</option>
                  <option value="Mathis Vernet">Mathis Vernet</option>
                  <option value="Youssef Assora">Youssef Assora</option>
                  <option value="Karine Petry">Karine Petry</option>
                </select>
              </div>
              <div>
                <label htmlFor="dateHeureRetourDepart" className="block text-sm font-medium text-gray-700">Date et heure départ - Retour</label>
                <input type="datetime-local" name="dateHeureRetourDepart" id="dateHeureRetourDepart" value={formData.dateHeureRetourDepart.replace(' ', 'T')} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateHeureRetourArrivee" className="block text-sm font-medium text-gray-700">Date et heure arrivée - Retour</label>
                <input type="datetime-local" name="dateHeureRetourArrivee" id="dateHeureRetourArrivee" value={formData.dateHeureRetourArrivee.replace(' ', 'T')} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="titreTransportAller" className="block text-sm font-medium text-gray-700">Titre de transport aller</label>
                <input type="text" name="titreTransportAller" id="titreTransportAller" value={formData.titreTransportAller} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="titreTransportRetour" className="block text-sm font-medium text-gray-700">Titre de transport retour</label>
                <input type="text" name="titreTransportRetour" id="titreTransportRetour" value={formData.titreTransportRetour} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="coutVoyage" className="block text-sm font-medium text-gray-700">Coût du voyage</label>
                <input type="number" name="coutVoyage" id="coutVoyage" step="0.01" value={formData.coutVoyage} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Annuler
              </button>
              <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                {editingVoyage ? 'Enregistrer les modifications' : 'Ajouter le voyage'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tableau principal avec défilement horizontal */}
      <div className="bg-white shadow-md rounded my-6 overflow-x-auto">
        <table className="min-w-max w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Label</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date d'inscription</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Statut de l'inscription</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Famille d'accueil</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Mode de transport</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Gare d'origine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Gare de vacances</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Acc. Aller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date et h départ - Aller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date et h arrivée - Aller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Acc. Retour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date et h départ - Retour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date et h arrivée - Retour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Titre de transport aller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Titre de transport retour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Coût voyage</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredVoyages.map((voyage) => (
              <tr key={voyage.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {voyage.id % 2 === 0 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m-6-8h6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
                      </svg>
                    )}
                    <div className="text-sm font-medium text-gray-900">{voyage.label}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.dateInscription ? formatDate(voyage.dateInscription) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(voyage.statutInscription)}`}>
                    {voyage.statutInscription}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.familleAccueil || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.modeTransport || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.gareOrigine || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.gareVacances || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.accompagnateurAller || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.dateHeureAllerDepart ? formatDateTime(voyage.dateHeureAllerDepart) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.dateHeureAllerArrivee ? formatDateTime(voyage.dateHeureAllerArrivee) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.accompagnateurRetour || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.dateHeureRetourDepart ? formatDateTime(voyage.dateHeureRetourDepart) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.dateHeureRetourArrivee ? formatDateTime(voyage.dateHeureRetourArrivee) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.titreTransportAller || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.titreTransportRetour || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{voyage.coutVoyage > 0 ? `${voyage.coutVoyage} €` : '—'}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VoyagesPage;
