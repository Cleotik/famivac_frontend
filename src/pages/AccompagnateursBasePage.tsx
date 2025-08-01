import React, { useState } from 'react';

interface Accompagnateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  photo?: string;
  dateNaissance: string;
  age: number;
  adresse: string;
  codePostal: string;
  ville: string;
  gareReference: string;
  carte: string;
  debutDisponibilite: string;
  finDisponibilite: string;
}

const AccompagnateursBasePage: React.FC = () => {
  const [accompagnateurs, setAccompagnateurs] = useState<Accompagnateur[]>([
    {
      id: 1,
      nom: "Balde",
      prenom: "Joël",
      email: "joel.martin@example.com",
      telephone: "0987654321",
      dateNaissance: "2020-03-09",
      age: 4,
      adresse: "",
      codePostal: "",
      ville: "",
      gareReference: "",
      carte: "Paris",
      debutDisponibilite: "2024-01-09",
      finDisponibilite: "2024-09-30"
    },
    {
      id: 2,
      nom: "Amara",
      prenom: "Youssef",
      email: "eva.petit@example.fr",
      telephone: "0456789012",
      dateNaissance: "2006-01-18",
      age: 19,
      adresse: "",
      codePostal: "",
      ville: "",
      gareReference: "",
      carte: "Lille",
      debutDisponibilite: "2024-01-09",
      finDisponibilite: "2024-09-15"
    },
    {
      id: 3,
      nom: "Patry",
      prenom: "Karine",
      email: "david.durand@example.fr",
      telephone: "0456789801",
      dateNaissance: "2010-09-02",
      age: 14,
      adresse: "",
      codePostal: "",
      ville: "",
      gareReference: "",
      carte: "Abbeville",
      debutDisponibilite: "2024-01-09",
      finDisponibilite: "2024-09-23"
    },
    {
      id: 4,
      nom: "Ternois",
      prenom: "Jérôme",
      email: "alice.dupont@example.fr",
      telephone: "0123456789",
      dateNaissance: "2015-09-23",
      age: 9,
      adresse: "",
      codePostal: "",
      ville: "",
      gareReference: "",
      carte: "Saint-Quentin",
      debutDisponibilite: "2024-01-09",
      finDisponibilite: "2024-09-30"
    },
    {
      id: 5,
      nom: "Venet",
      prenom: "Mathis",
      email: "catherine.lemoine@example.fr",
      telephone: "0234567890",
      dateNaissance: "2007-05-16",
      age: 18,
      adresse: "",
      codePostal: "",
      ville: "",
      gareReference: "",
      carte: "Reims",
      debutDisponibilite: "2024-11-09",
      finDisponibilite: "2024-09-30"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingAccompagnateur, setEditingAccompagnateur] = useState<Accompagnateur | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Formulaire intégré directement
  const [formData, setFormData] = useState<Omit<Accompagnateur, 'id' | 'age'>>({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateNaissance: '',
    adresse: '',
    codePostal: '',
    ville: '',
    gareReference: '',
    carte: '',
    debutDisponibilite: '',
    finDisponibilite: ''
  });

  const handleShowForm = (accompagnateur?: Accompagnateur) => {
    if (accompagnateur) {
      setFormData({
        nom: accompagnateur.nom,
        prenom: accompagnateur.prenom,
        email: accompagnateur.email,
        telephone: accompagnateur.telephone,
        dateNaissance: accompagnateur.dateNaissance,
        adresse: accompagnateur.adresse || '',
        codePostal: accompagnateur.codePostal || '',
        ville: accompagnateur.ville || '',
        gareReference: accompagnateur.gareReference || '',
        carte: accompagnateur.carte || '',
        debutDisponibilite: accompagnateur.debutDisponibilite,
        finDisponibilite: accompagnateur.finDisponibilite
      });
      setEditingAccompagnateur(accompagnateur);
    } else {
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        dateNaissance: '',
        adresse: '',
        codePostal: '',
        ville: '',
        gareReference: '',
        carte: '',
        debutDisponibilite: '',
        finDisponibilite: ''
      });
      setEditingAccompagnateur(null);
    }
    setShowForm(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculer l'âge à partir de la date de naissance
    let age = 0;
    if (formData.dateNaissance) {
      const birthDate = new Date(formData.dateNaissance);
      const today = new Date();
      age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
    }
    
    if (editingAccompagnateur) {
      // Modification
      setAccompagnateurs(prevAccompagnateurs =>
        prevAccompagnateurs.map(a => (a.id === editingAccompagnateur.id ? { ...formData, id: a.id, age } : a))
      );
    } else {
      // Ajout
      setAccompagnateurs(prevAccompagnateurs => [
        ...prevAccompagnateurs,
        { ...formData, id: Date.now(), age } // Génère un ID simple pour la démo
      ]);
    }
    
    setShowForm(false);
    setEditingAccompagnateur(null);
  };

  const handleDeleteAccompagnateur = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet accompagnateur ?')) {
      setAccompagnateurs(prevAccompagnateurs => prevAccompagnateurs.filter(a => a.id !== id));
    }
  };

  const filteredAccompagnateurs = accompagnateurs.filter(accompagnateur =>
    accompagnateur.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accompagnateur.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accompagnateur.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accompagnateur.carte.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fonction pour formater la date au format français
  const formatDate = (dateString: string) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  // Fonction pour obtenir la couleur du badge de carte/ville
  const getCarteColor = (carte: string): string => {
    const carteColors: Record<string, string> = {
      'Paris': 'bg-green-100 text-green-800',
      'Lille': 'bg-blue-100 text-blue-800',
      'Abbeville': 'bg-cyan-100 text-cyan-800',
      'Saint-Quentin': 'bg-green-100 text-green-800',
      'Reims': 'bg-yellow-100 text-yellow-800',
      'Epernay': 'bg-orange-100 text-orange-800'
    };
    
    return carteColors[carte] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold">Accompagnateurs</h1>
          <span className="text-gray-500">Base de données</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleShowForm()}
            className="bg-gray-800 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded"
          >
            Ajouter dossier
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="dropdown relative">
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Plannings
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <div className="dropdown relative">
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Trajets
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <div className="dropdown relative">
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Enfants
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <div className="dropdown relative">
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Suivi des inscriptions
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <div className="ml-auto flex items-center space-x-2">
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Grouper
          </button>
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Filtre
          </button>
          <button className="border border-gray-300 rounded px-3 py-1 flex items-center text-sm">
            Trier
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 pl-8 text-sm"
            />
            <svg className="w-4 h-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Formulaire intégré */}
      {showForm && (
        <div className="bg-white shadow-md rounded p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingAccompagnateur ? 'Modifier l\'accompagnateur' : 'Ajouter un accompagnateur'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700">Nom</label>
                <input type="text" name="nom" id="nom" value={formData.nom} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="prenom" className="block text-sm font-medium text-gray-700">Prénom</label>
                <input type="text" name="prenom" id="prenom" value={formData.prenom} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="telephone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                <input type="tel" name="telephone" id="telephone" value={formData.telephone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700">Date de naissance</label>
                <input type="date" name="dateNaissance" id="dateNaissance" value={formData.dateNaissance} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700">Adresse</label>
                <input type="text" name="adresse" id="adresse" value={formData.adresse} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="codePostal" className="block text-sm font-medium text-gray-700">Code Postal</label>
                <input type="text" name="codePostal" id="codePostal" value={formData.codePostal} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="ville" className="block text-sm font-medium text-gray-700">Ville</label>
                <input type="text" name="ville" id="ville" value={formData.ville} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="gareReference" className="block text-sm font-medium text-gray-700">Gare de référence</label>
                <input type="text" name="gareReference" id="gareReference" value={formData.gareReference} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="carte" className="block text-sm font-medium text-gray-700">Carte / Ville</label>
                <select name="carte" id="carte" value={formData.carte} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="">Sélectionner une ville</option>
                  <option value="Paris">Paris</option>
                  <option value="Lille">Lille</option>
                  <option value="Abbeville">Abbeville</option>
                  <option value="Saint-Quentin">Saint-Quentin</option>
                  <option value="Reims">Reims</option>
                  <option value="Epernay">Epernay</option>
                </select>
              </div>
              <div>
                <label htmlFor="debutDisponibilite" className="block text-sm font-medium text-gray-700">Début disponibilité</label>
                <input type="date" name="debutDisponibilite" id="debutDisponibilite" value={formData.debutDisponibilite} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="finDisponibilite" className="block text-sm font-medium text-gray-700">Fin disponibilité</label>
                <input type="date" name="finDisponibilite" id="finDisponibilite" value={formData.finDisponibilite} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Annuler
              </button>
              <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                {editingAccompagnateur ? 'Enregistrer les modifications' : 'Ajouter l\'accompagnateur'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tableau des accompagnateurs */}
      <div className="bg-white shadow-md rounded my-6 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom et Prénom</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Téléphone</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Photo</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date de naissance</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Âge</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adresse</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code Postal</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ville</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gare de référence</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carte / Ville</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Début disponibilité</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fin disponibilité</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAccompagnateurs.map((accompagnateur) => (
              <tr key={accompagnateur.id}>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{`${accompagnateur.prenom} ${accompagnateur.nom}`}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.email}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.telephone}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  {accompagnateur.photo ? (
                    <img src={accompagnateur.photo} alt={`Photo de ${accompagnateur.prenom}`} className="h-8 w-8 rounded-full" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{formatDate(accompagnateur.dateNaissance)}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.age}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.adresse || '—'}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.codePostal || '—'}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.ville || '—'}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{accompagnateur.gareReference || '—'}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  {accompagnateur.carte ? (
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCarteColor(accompagnateur.carte)}`}>
                      {accompagnateur.carte}
                    </span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{formatDate(accompagnateur.debutDisponibilite)}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{formatDate(accompagnateur.finDisponibilite)}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <button onClick={() => handleShowForm(accompagnateur)} className="text-indigo-600 hover:text-indigo-900 mr-2">Modifier</button>
                  <button onClick={() => handleDeleteAccompagnateur(accompagnateur.id)} className="text-red-600 hover:text-red-900">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Bouton Ajouter dossier en bas */}
      <div className="flex items-center mt-4">
        <button
          onClick={() => handleShowForm()}
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Ajouter dossier
        </button>
      </div>
    </div>
  );
};

export default AccompagnateursBasePage;
