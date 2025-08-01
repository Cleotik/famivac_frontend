import React, { useState } from 'react';

interface Sejour {
  id: number;
  nomPrenom: string;
  accueilComplexe: boolean;
  typeSejour: string;
  inscripteur: string;
  familleAccueil: string;
  dateInscription: string;
  statutInscription: 'Acceptée' | 'Refusée' | 'En attente';
  debutSejour: string;
  finSejour: string;
  premierSejour: boolean;
  duree: number;
  dateEnvoiDossierFamille: string;
  dateEnvoiDossierInscripteur: string;
  gestionInterne: string;
  transportReserve: boolean;
}

const SejoursPage: React.FC = () => {
  // Données factices pour les séjours (limitées à quelques exemples)
  const [sejours, setSejours] = useState<Sejour[]>([
    {
      id: 1,
      nomPrenom: 'Camara',
      accueilComplexe: false,
      typeSejour: '2- Automne 2024',
      inscripteur: 'Service Protection de l\'Enfance',
      familleAccueil: 'Johan Dupont',
      dateInscription: '2024-01-09',
      statutInscription: 'Acceptée',
      debutSejour: '2024-01-09',
      finSejour: '2024-09-30',
      premierSejour: true,
      duree: 30,
      dateEnvoiDossierFamille: '',
      dateEnvoiDossierInscripteur: '',
      gestionInterne: '',
      transportReserve: true
    },
    {
      id: 3,
      nomPrenom: 'Diongue Médoune',
      accueilComplexe: true,
      typeSejour: '',
      inscripteur: 'Foyer des Jeunes Talents',
      familleAccueil: '',
      dateInscription: '2024-09-22',
      statutInscription: 'Refusée',
      debutSejour: '',
      finSejour: '',
      premierSejour: false,
      duree: 0,
      dateEnvoiDossierFamille: '',
      dateEnvoiDossierInscripteur: '',
      gestionInterne: '',
      transportReserve: false
    },
    {
      id: 23,
      nomPrenom: 'Solange Testo',
      accueilComplexe: true,
      typeSejour: '4- Hiver 2025',
      inscripteur: 'Clair Logis',
      familleAccueil: 'Jean Bengigliol',
      dateInscription: '2024-10-06',
      statutInscription: 'Acceptée',
      debutSejour: '2024-12-15',
      finSejour: '2024-12-31',
      premierSejour: true,
      duree: 17,
      dateEnvoiDossierFamille: '2024-10-06',
      dateEnvoiDossierInscripteur: '2024-10-07',
      gestionInterne: 'Médoune Diongue',
      transportReserve: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingSejour, setEditingSejour] = useState<Sejour | null>(null);

  // Formulaire pour ajouter/modifier un séjour
  const [formData, setFormData] = useState<Omit<Sejour, 'id'>>({
    nomPrenom: '',
    accueilComplexe: false,
    typeSejour: '',
    inscripteur: '',
    familleAccueil: '',
    dateInscription: '',
    statutInscription: 'En attente',
    debutSejour: '',
    finSejour: '',
    premierSejour: false,
    duree: 0,
    dateEnvoiDossierFamille: '',
    dateEnvoiDossierInscripteur: '',
    gestionInterne: '',
    transportReserve: false
  });

  // Gestion de l'affichage du formulaire
  const handleShowForm = (sejour?: Sejour) => {
    if (sejour) {
      setFormData({
        nomPrenom: sejour.nomPrenom,
        accueilComplexe: sejour.accueilComplexe,
        typeSejour: sejour.typeSejour,
        inscripteur: sejour.inscripteur,
        familleAccueil: sejour.familleAccueil,
        dateInscription: sejour.dateInscription,
        statutInscription: sejour.statutInscription,
        debutSejour: sejour.debutSejour,
        finSejour: sejour.finSejour,
        premierSejour: sejour.premierSejour,
        duree: sejour.duree,
        dateEnvoiDossierFamille: sejour.dateEnvoiDossierFamille,
        dateEnvoiDossierInscripteur: sejour.dateEnvoiDossierInscripteur,
        gestionInterne: sejour.gestionInterne,
        transportReserve: sejour.transportReserve
      });
      setEditingSejour(sejour);
    } else {
      setFormData({
        nomPrenom: '',
        accueilComplexe: false,
        typeSejour: '',
        inscripteur: '',
        familleAccueil: '',
        dateInscription: '',
        statutInscription: 'En attente',
        debutSejour: '',
        finSejour: '',
        premierSejour: false,
        duree: 0,
        dateEnvoiDossierFamille: '',
        dateEnvoiDossierInscripteur: '',
        gestionInterne: '',
        transportReserve: false
      });
      setEditingSejour(null);
    }
    setShowForm(true);
  };

  // Gestion des changements dans le formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'duree') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSejour) {
      // Modification
      setSejours(prevSejours =>
        prevSejours.map(s => (s.id === editingSejour.id ? { ...s, ...formData } : s))
      );
    } else {
      // Ajout
      setSejours(prevSejours => [
        ...prevSejours,
        { 
          ...formData, 
          id: Date.now()
        } as Sejour
      ]);
    }
    
    setShowForm(false);
    setEditingSejour(null);
  };

  // Suppression d'un séjour
  const handleDeleteSejour = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce séjour ?')) {
      setSejours(prevSejours => prevSejours.filter(s => s.id !== id));
    }
  };

  // Filtrage des séjours
  const filteredSejours = sejours.filter(sejour => {
    const searchLower = searchTerm.toLowerCase();
    return (
      sejour.nomPrenom.toLowerCase().includes(searchLower) ||
      sejour.inscripteur.toLowerCase().includes(searchLower) ||
      sejour.typeSejour.toLowerCase().includes(searchLower) ||
      sejour.statutInscription.toLowerCase().includes(searchLower)
    );
  });

  // Formatage de la date en format court (jour/mois/année)
  const formatDate = (dateString: string) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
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

  // Fonction pour obtenir la classe CSS du type de séjour
  const getSeasonClass = (typeSejour: string) => {
    if (typeSejour.includes('Été')) return 'bg-yellow-100 text-yellow-800';
    if (typeSejour.includes('Automne')) return 'bg-orange-100 text-orange-800';
    if (typeSejour.includes('Noël')) return 'bg-red-100 text-red-800';
    if (typeSejour.includes('Hiver')) return 'bg-blue-100 text-blue-800';
    if (typeSejour.includes('Printemps')) return 'bg-green-100 text-green-800';
    if (typeSejour.includes('Week-end')) return 'bg-purple-100 text-purple-800';
    return 'bg-gray-100 text-gray-800';
  };

  // Génère les initiales pour l'avatar
  const getInitials = (name: string) => {
    if (!name) return '';
    const nameParts = name.split(' ');
    if (nameParts.length === 1) return nameParts[0].charAt(0).toUpperCase();
    return (nameParts[0].charAt(0) + nameParts[1].charAt(0)).toUpperCase();
  };

  return (
    <div className="container mx-auto p-4">
      {/* En-tête avec onglets */}
      <div className="flex items-center mb-4 border-b border-gray-200">
        <div className="flex space-x-4">
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800">Enfants</button>
          <button className="px-4 py-2 text-gray-800 border-b-2 border-gray-800 font-medium">Séjours</button>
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
            {editingSejour ? 'Modifier le séjour' : 'Ajouter un séjour'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label htmlFor="nomPrenom" className="block text-sm font-medium text-gray-700">Nom et Prénom</label>
                <input type="text" name="nomPrenom" id="nomPrenom" value={formData.nomPrenom} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="accueilComplexe" className="flex items-center mt-4">
                  <input type="checkbox" name="accueilComplexe" id="accueilComplexe" checked={formData.accueilComplexe} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                  <span className="ml-2 text-sm text-gray-900">Accueil complexe</span>
                </label>
              </div>
              <div>
                <label htmlFor="typeSejour" className="block text-sm font-medium text-gray-700">Type de séjour</label>
                <select name="typeSejour" id="typeSejour" value={formData.typeSejour} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="">Sélectionner un type</option>
                  <option value="1- Été 2024">1- Été 2024</option>
                  <option value="2- Automne 2024">2- Automne 2024</option>
                  <option value="3- Noël 2024">3- Noël 2024</option>
                  <option value="4- Hiver 2025">4- Hiver 2025</option>
                  <option value="5- Printemps 2025">5- Printemps 2025</option>
                  <option value="6- Été 2025">6- Été 2025</option>
                  <option value="Week-end">Week-end</option>
                </select>
              </div>
              <div>
                <label htmlFor="inscripteur" className="block text-sm font-medium text-gray-700">Inscripteur</label>
                <input type="text" name="inscripteur" id="inscripteur" value={formData.inscripteur} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="familleAccueil" className="block text-sm font-medium text-gray-700">Famille d'accueil</label>
                <input type="text" name="familleAccueil" id="familleAccueil" value={formData.familleAccueil} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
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
                <label htmlFor="debutSejour" className="block text-sm font-medium text-gray-700">Début du séjour</label>
                <input type="date" name="debutSejour" id="debutSejour" value={formData.debutSejour} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="finSejour" className="block text-sm font-medium text-gray-700">Fin du séjour</label>
                <input type="date" name="finSejour" id="finSejour" value={formData.finSejour} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="premierSejour" className="flex items-center mt-4">
                  <input type="checkbox" name="premierSejour" id="premierSejour" checked={formData.premierSejour} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                  <span className="ml-2 text-sm text-gray-900">Premier séjour</span>
                </label>
              </div>
              <div>
                <label htmlFor="duree" className="block text-sm font-medium text-gray-700">Durée (jours)</label>
                <input type="number" name="duree" id="duree" min="0" value={formData.duree} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateEnvoiDossierFamille" className="block text-sm font-medium text-gray-700">Date envoi dossier - Famille</label>
                <input type="date" name="dateEnvoiDossierFamille" id="dateEnvoiDossierFamille" value={formData.dateEnvoiDossierFamille} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateEnvoiDossierInscripteur" className="block text-sm font-medium text-gray-700">Date envoi dossier - Inscripteur</label>
                <input type="date" name="dateEnvoiDossierInscripteur" id="dateEnvoiDossierInscripteur" value={formData.dateEnvoiDossierInscripteur} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="gestionInterne" className="block text-sm font-medium text-gray-700">Gestion interne</label>
                <input type="text" name="gestionInterne" id="gestionInterne" value={formData.gestionInterne} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="transportReserve" className="flex items-center mt-4">
                  <input type="checkbox" name="transportReserve" id="transportReserve" checked={formData.transportReserve} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                  <span className="ml-2 text-sm text-gray-900">Transport réservé</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Annuler
              </button>
              <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                {editingSejour ? 'Enregistrer les modifications' : 'Ajouter le séjour'}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Nom et Prénom</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Accueil complexe</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Type de séjour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Inscripteur</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Famille d'accueil</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date d'inscription</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Statut</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Début du séjour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Fin du séjour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">1er Séjour</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Durée</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date envoi dossier - Famille</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date d'envoi dossier - Inscripteur</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Gestion interne</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Transport réservé</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredSejours.map((sejour) => (
              <tr key={sejour.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{sejour.nomPrenom}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {sejour.accueilComplexe ? (
                    <div className="flex justify-center">
                      <div className="h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">—</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {sejour.typeSejour ? (
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSeasonClass(sejour.typeSejour)}`}>
                      {sejour.typeSejour}
                    </span>
                  ) : (
                    <div className="text-sm text-gray-500">—</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{sejour.inscripteur || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{sejour.familleAccueil || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{sejour.dateInscription ? formatDate(sejour.dateInscription) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(sejour.statutInscription)}`}>
                    {sejour.statutInscription}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{sejour.debutSejour ? formatDate(sejour.debutSejour) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{sejour.finSejour ? formatDate(sejour.finSejour) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {sejour.premierSejour ? (
                    <div className="flex justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">—</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="text-sm text-gray-900">{sejour.duree > 0 ? sejour.duree : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="text-sm text-gray-900">{sejour.dateEnvoiDossierFamille ? formatDate(sejour.dateEnvoiDossierFamille) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="text-sm text-gray-900">{sejour.dateEnvoiDossierInscripteur ? formatDate(sejour.dateEnvoiDossierInscripteur) : '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {sejour.gestionInterne ? (
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-medium">
                          {getInitials(sejour.gestionInterne)}
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{sejour.gestionInterne}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">—</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {sejour.transportReserve ? (
                    <div className="flex justify-center">
                      <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SejoursPage;
