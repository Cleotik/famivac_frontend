import React, { useState, useEffect } from 'react';

interface Voyage {
  id: number;
  label: string;
  dateInscription: string;
  statut: string;
  familleAccueil: string;
  modeTransport: string;
  gareOrigine: string;
  dateRendezVous: string;
  accompagnateurAller: string;
  dateHeureDepart: string;
  dateHeureArrivee: string;
  accompagnateurRetour: string;
  dateHeureDepartRetour: string;
  dateHeureArriveeRetour: string;
  titreTransportAller: string;
  titreTransportRetour: string;
  coutVoyage: number;
}

interface Sejour {
  id: number;
  nomPrenom: string;
  accueilComplexe: boolean;
  typeSejour: string;
  inscripteur: string;
  familleAccueil: string;
  dateInscription: string;
  statut: string;
  debutSejour: string;
  finSejour: string;
  premierSejour: boolean;
  duree: number;
  dateEnvoiDossierFamille: string;
  dateEnvoiDossierInscripteur: string;
  gestionInterne: string;
  transportRetour: boolean;
}

const ArchivesPage: React.FC = () => {
  // État pour les onglets
  const [activeTab, setActiveTab] = useState<'voyages' | 'sejours'>('voyages');
  
  // État pour les données
  const [voyagesArchives, setVoyagesArchives] = useState<Voyage[]>([]);
  const [sejoursArchives, setSejoursArchives] = useState<Sejour[]>([]);
  
  // État pour la recherche
  const [searchTerm, setSearchTerm] = useState('');
  
  // Données factices pour les voyages archivés
  const voyagesData: Voyage[] = [
    {
      id: 1,
      label: "Camara",
      dateInscription: "2024-01-09",
      statut: "Acceptée",
      familleAccueil: "Jean Dupont",
      modeTransport: "Train",
      gareOrigine: "Gare d'Austerlitz",
      dateRendezVous: "2024-01-15",
      accompagnateurAller: "Jérôme Ternois",
      dateHeureDepart: "2024-01-15T09:00",
      dateHeureArrivee: "2024-01-15T10:30",
      accompagnateurRetour: "Joël Balde",
      dateHeureDepartRetour: "2024-01-22T15:00",
      dateHeureArriveeRetour: "2024-01-22T16:30",
      titreTransportAller: "Billet SNCF",
      titreTransportRetour: "Billet SNCF",
      coutVoyage: 120
    },
    {
      id: 2,
      label: "Rigot",
      dateInscription: "2024-02-05",
      statut: "Acceptée",
      familleAccueil: "Marie Dubois",
      modeTransport: "Train",
      gareOrigine: "Gare du Nord",
      dateRendezVous: "2024-02-10",
      accompagnateurAller: "Joël Balde",
      dateHeureDepart: "2024-02-10T07:00",
      dateHeureArrivee: "2024-02-10T08:30",
      accompagnateurRetour: "Joël Balde",
      dateHeureDepartRetour: "2024-02-17T18:00",
      dateHeureArriveeRetour: "2024-02-17T19:30",
      titreTransportAller: "Billet SNCF",
      titreTransportRetour: "Billet SNCF",
      coutVoyage: 95
    },
    {
      id: 3,
      label: "Robuchon",
      dateInscription: "2024-03-15",
      statut: "Acceptée",
      familleAccueil: "",
      modeTransport: "Train",
      gareOrigine: "Gare de l'Est",
      dateRendezVous: "2024-03-20",
      accompagnateurAller: "Jérôme Ternois",
      dateHeureDepart: "2024-03-20T08:30",
      dateHeureArrivee: "2024-03-20T10:00",
      accompagnateurRetour: "Mathis Venet",
      dateHeureDepartRetour: "2024-03-27T16:30",
      dateHeureArriveeRetour: "2024-03-27T18:00",
      titreTransportAller: "Billet SNCF",
      titreTransportRetour: "Billet SNCF",
      coutVoyage: 110
    },
    {
      id: 4,
      label: "Roselmack",
      dateInscription: "2024-04-01",
      statut: "Acceptée",
      familleAccueil: "",
      modeTransport: "Train",
      gareOrigine: "Gare Montparnasse",
      dateRendezVous: "2024-04-05",
      accompagnateurAller: "Mathis Venet",
      dateHeureDepart: "2024-04-05T09:00",
      dateHeureArrivee: "2024-04-05T11:00",
      accompagnateurRetour: "Youssef Amara",
      dateHeureDepartRetour: "2024-04-12T17:00",
      dateHeureArriveeRetour: "2024-04-12T19:00",
      titreTransportAller: "Billet SNCF",
      titreTransportRetour: "Billet SNCF",
      coutVoyage: 130
    },
    {
      id: 5,
      label: "Telie",
      dateInscription: "2024-04-15",
      statut: "Acceptée",
      familleAccueil: "",
      modeTransport: "Train",
      gareOrigine: "Gare Montparnasse",
      dateRendezVous: "2024-04-20",
      accompagnateurAller: "Youssef Amara",
      dateHeureDepart: "2024-04-20T11:00",
      dateHeureArrivee: "2024-04-20T13:00",
      accompagnateurRetour: "Karine Patry",
      dateHeureDepartRetour: "2024-04-27T15:00",
      dateHeureArriveeRetour: "2024-04-27T17:00",
      titreTransportAller: "Billet SNCF",
      titreTransportRetour: "Billet SNCF",
      coutVoyage: 115
    }
  ];
  
  // Données factices pour les séjours archivés
  const sejoursData: Sejour[] = [
    {
      id: 1,
      nomPrenom: "Camara",
      accueilComplexe: true,
      typeSejour: "2- Automne 2024",
      inscripteur: "Service Protection de l'Enfance",
      familleAccueil: "Jean Dupont",
      dateInscription: "2024-01-09",
      statut: "Acceptée",
      debutSejour: "2024-01-15",
      finSejour: "2024-01-30",
      premierSejour: false,
      duree: 15,
      dateEnvoiDossierFamille: "2024-01-01",
      dateEnvoiDossierInscripteur: "2024-01-01",
      gestionInterne: "Médoune Diongue",
      transportRetour: true
    },
    {
      id: 2,
      nomPrenom: "Telie",
      accueilComplexe: false,
      typeSejour: "3- Noël 2024",
      inscripteur: "Association Sourires d'Enfants",
      familleAccueil: "",
      dateInscription: "2024-04-07",
      statut: "Acceptée",
      debutSejour: "2024-04-20",
      finSejour: "2024-05-05",
      premierSejour: true,
      duree: 15,
      dateEnvoiDossierFamille: "",
      dateEnvoiDossierInscripteur: "",
      gestionInterne: "",
      transportRetour: true
    },
    {
      id: 3,
      nomPrenom: "Diongue Médoune",
      accueilComplexe: true,
      typeSejour: "",
      inscripteur: "Foyer des Jeunes Talents",
      familleAccueil: "",
      dateInscription: "2024-02-22",
      statut: "Refusée",
      debutSejour: "",
      finSejour: "",
      premierSejour: false,
      duree: 0,
      dateEnvoiDossierFamille: "",
      dateEnvoiDossierInscripteur: "",
      gestionInterne: "",
      transportRetour: false
    },
    {
      id: 4,
      nomPrenom: "Roselmack",
      accueilComplexe: true,
      typeSejour: "5- Printemps 2024",
      inscripteur: "Service Enfance et Famille",
      familleAccueil: "",
      dateInscription: "2024-03-03",
      statut: "Acceptée",
      debutSejour: "2024-04-05",
      finSejour: "2024-04-20",
      premierSejour: false,
      duree: 15,
      dateEnvoiDossierFamille: "",
      dateEnvoiDossierInscripteur: "",
      gestionInterne: "",
      transportRetour: true
    },
    {
      id: 5,
      nomPrenom: "Rigot",
      accueilComplexe: true,
      typeSejour: "",
      inscripteur: "Association Les Aventuriers",
      familleAccueil: "",
      dateInscription: "2024-02-10",
      statut: "En attente",
      debutSejour: "",
      finSejour: "",
      premierSejour: false,
      duree: 0,
      dateEnvoiDossierFamille: "",
      dateEnvoiDossierInscripteur: "",
      gestionInterne: "",
      transportRetour: false
    }
  ];
  
  // Fonction pour filtrer les voyages archivés (date de retour passée)
  const filterArchivedVoyages = () => {
    const today = new Date();
    return voyagesData.filter(voyage => {
      const dateRetour = new Date(voyage.dateHeureArriveeRetour);
      return dateRetour < today;
    });
  };
  
  // Fonction pour filtrer les séjours archivés (date de fin passée)
  const filterArchivedSejours = () => {
    const today = new Date();
    return sejoursData.filter(sejour => {
      if (!sejour.finSejour) return false;
      const dateFin = new Date(sejour.finSejour);
      return dateFin < today;
    });
  };
  
  // Fonction pour rechercher dans les archives
  const searchInVoyages = (voyages: Voyage[]) => {
    if (!searchTerm) return voyages;
    
    return voyages.filter(voyage => 
      voyage.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voyage.familleAccueil.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voyage.accompagnateurAller.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voyage.accompagnateurRetour.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };
  
  const searchInSejours = (sejours: Sejour[]) => {
    if (!searchTerm) return sejours;
    
    return sejours.filter(sejour => 
      sejour.nomPrenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sejour.inscripteur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sejour.familleAccueil.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sejour.typeSejour.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };
  
  // Formater la date
  const formatDate = (dateString: string) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };
  
  // Formater l'heure
  const formatTime = (dateTimeString: string) => {
    if (!dateTimeString) return '—';
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };
  
  // Effet pour charger les données archivées au chargement de la page
  useEffect(() => {
    setVoyagesArchives(filterArchivedVoyages());
    setSejoursArchives(filterArchivedSejours());
  }, []);
  
  // Filtrer les résultats en fonction de la recherche
  const filteredVoyages = searchInVoyages(voyagesArchives);
  const filteredSejours = searchInSejours(sejoursArchives);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Archives</h1>
      
      {/* Onglets */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium ${
            activeTab === 'voyages'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('voyages')}
        >
          Voyages archivés
        </button>
        <button
          className={`py-2 px-4 font-medium ${
            activeTab === 'sejours'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('sejours')}
        >
          Séjours archivés
        </button>
      </div>
      
      {/* Barre de recherche */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Contenu des onglets */}
      {activeTab === 'voyages' ? (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Voyages archivés</h2>
            <div className="flex space-x-2">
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
          
          {filteredVoyages.length > 0 ? (
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Label
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date d'inscription
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Famille d'accueil
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Mode de transport
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gare d'origine
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date de rendez-vous
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acc. Aller
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date et heure départ - Aller
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date et heure arrivée - Aller
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acc. Retour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date et heure départ - Retour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date et heure arrivée - Retour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Titre de transport aller
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Titre de transport retour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Coût voyage
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredVoyages.map((voyage) => (
                    <tr key={voyage.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{voyage.label}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(voyage.dateInscription)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          voyage.statut === 'Acceptée' ? 'bg-green-100 text-green-800' :
                          voyage.statut === 'Refusée' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {voyage.statut}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.familleAccueil || '—'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.modeTransport}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.gareOrigine}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(voyage.dateRendezVous)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.accompagnateurAller}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(voyage.dateHeureDepart)} {formatTime(voyage.dateHeureDepart)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(voyage.dateHeureArrivee)} {formatTime(voyage.dateHeureArrivee)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.accompagnateurRetour}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(voyage.dateHeureDepartRetour)} {formatTime(voyage.dateHeureDepartRetour)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(voyage.dateHeureArriveeRetour)} {formatTime(voyage.dateHeureArriveeRetour)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.titreTransportAller}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.titreTransportRetour}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{voyage.coutVoyage} €</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun voyage archivé</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucun voyage avec date de retour passée n'a été trouvé.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Séjours archivés</h2>
            <div className="flex space-x-2">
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
          
          {filteredSejours.length > 0 ? (
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nom et Prénom
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Accueil complexe
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type de séjour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Inscripteur
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Famille d'accueil
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date d'inscription
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut de l'inscription
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Début du séjour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fin du séjour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      1er Séjour
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Durée
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date envoi dossier - Famille
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date d'envoi dossier - Inscripteur
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gestion interne
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Transport réservé
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSejours.map((sejour) => (
                    <tr key={sejour.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{sejour.nomPrenom}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {sejour.accueilComplexe ? (
                            <svg className="h-5 w-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                          ) : '—'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sejour.typeSejour || '—'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sejour.inscripteur}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sejour.familleAccueil || '—'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(sejour.dateInscription)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          sejour.statut === 'Acceptée' ? 'bg-green-100 text-green-800' :
                          sejour.statut === 'Refusée' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {sejour.statut}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(sejour.debutSejour)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(sejour.finSejour)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {sejour.premierSejour ? (
                            <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : '—'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sejour.duree > 0 ? sejour.duree : '—'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(sejour.dateEnvoiDossierFamille)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(sejour.dateEnvoiDossierInscripteur)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{sejour.gestionInterne || '—'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {sejour.transportRetour ? (
                            <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun séjour archivé</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucun séjour avec date de fin passée n'a été trouvé.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ArchivesPage;
