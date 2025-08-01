import React, { useState, useEffect } from 'react';
import FamilleAccueilForm from './FamilleAccueilForm';

interface ProfilSouhaite {
  id: string;
  label: string;
}

interface SexeAccepte {
  id: string;
  label: string;
}

type StatutFamille = 'Active' | 'Inactive' | 'Radiée';

interface FamilleAccueil {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance?: string;
  age?: number;
  adresse: string;
  codePostal?: string;
  ville?: string;
  telephone: string;
  email: string;
  hv?: boolean; // Hors Vacances
  gareReference?: string;
  capaciteAccueil: number;
  statut: StatutFamille;
  fichePresentation?: string;
  profilsSouhaites?: ProfilSouhaite[];
  sexeAccepte?: SexeAccepte[];
}

// Type pour le tri
type SortDirection = "asc" | "desc" | null;
type SortConfig = {
  key: keyof FamilleAccueil | "";
  direction: SortDirection;
};

const FamillesVacancesPage: React.FC = () => {
  const profilsOptions: ProfilSouhaite[] = [
    { id: '3-6', label: '3-6 ans' },
    { id: '7-10', label: '7-10 ans' },
    { id: '11-14', label: '11-14 ans' },
    { id: '15-17', label: '15-17 ans' }
  ];

  const sexeOptions: SexeAccepte[] = [
    { id: 'filles', label: 'Filles' },
    { id: 'garcons', label: 'Garçons' }
  ];

  const statutOptions: StatutFamille[] = ['Active', 'Inactive', 'Radiée'];

  const [famillesData, setFamillesData] = useState<FamilleAccueil[]>([
    {
      id: 1,
      nom: "Dubois",
      prenom: "Pierre",
      dateNaissance: "1975-05-15",
      age: 48,
      adresse: "15 rue des Lilas",
      codePostal: "75020",
      ville: "Paris",
      telephone: "01 45 67 89 10",
      email: "pierre.dubois@email.com",
      hv: true,
      gareReference: "Gare de Lyon",
      capaciteAccueil: 2,
      statut: 'Active',
      profilsSouhaites: [
        { id: '3-6', label: '3-6 ans' },
        { id: '7-10', label: '7-10 ans' }
      ],
      sexeAccepte: [
        { id: 'filles', label: 'Filles' }
      ]
    },
    {
      id: 2,
      nom: "Martin",
      prenom: "Sophie",
      dateNaissance: "1980-10-22",
      age: 43,
      adresse: "8 avenue Victor Hugo",
      codePostal: "69002",
      ville: "Lyon",
      telephone: "04 78 12 34 56",
      email: "sophie.martin@email.com",
      hv: false,
      gareReference: "Gare de Lyon Part-Dieu",
      capaciteAccueil: 3,
      statut: 'Active',
      profilsSouhaites: [
        { id: '7-10', label: '7-10 ans' },
        { id: '11-14', label: '11-14 ans' }
      ],
      sexeAccepte: [
        { id: 'filles', label: 'Filles' }
      ]
    },
    {
      id: 3,
      nom: "Petit",
      prenom: "Jean",
      dateNaissance: "1972-03-08",
      age: 51,
      adresse: "25 boulevard Gambetta",
      codePostal: "33000",
      ville: "Bordeaux",
      telephone: "05 56 78 90 12",
      email: "jean.petit@email.com",
      hv: true,
      gareReference: "Gare de Bordeaux Saint-Jean",
      capaciteAccueil: 1,
      statut: 'Inactive',
      profilsSouhaites: [
        { id: '3-6', label: '3-6 ans' }
      ],
      sexeAccepte: [
        { id: 'garcons', label: 'Garçons' }
      ]
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingFamille, setEditingFamille] = useState<FamilleAccueil | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFamilles, setFilteredFamilles] = useState<FamilleAccueil[]>(famillesData);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: "", direction: null });
  const [selectedProfils, setSelectedProfils] = useState<string[]>([]);

  // Filtrer et trier les familles
  useEffect(() => {
    let filtered = [...famillesData];
    
    // Filtre global de recherche
    if (searchTerm.trim() !== "") {
      const lowercasedSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (famille) =>
          famille.nom.toLowerCase().includes(lowercasedSearch) ||
          famille.prenom.toLowerCase().includes(lowercasedSearch) ||
          (famille.ville && famille.ville.toLowerCase().includes(lowercasedSearch)) ||
          (famille.adresse && famille.adresse.toLowerCase().includes(lowercasedSearch)) ||
          (famille.codePostal && famille.codePostal.toLowerCase().includes(lowercasedSearch)) ||
          (famille.gareReference && famille.gareReference.toLowerCase().includes(lowercasedSearch))
      );
    }
    
    // Filtre par profils souhaités
    if (selectedProfils.length > 0) {
      filtered = filtered.filter((famille) => {
        if (!famille.profilsSouhaites || famille.profilsSouhaites.length === 0) {
          return false;
        }
        return famille.profilsSouhaites.some(profil => 
          selectedProfils.includes(profil.id)
        );
      });
    }
    
    // Tri
    if (sortConfig.key && sortConfig.direction) {
      filtered.sort((a, b) => {
        const key = sortConfig.key as keyof FamilleAccueil;
        
        if (key === "dateNaissance") {
          // Tri par date
          const dateA = a[key] ? new Date(a[key] as string).getTime() : 0;
          const dateB = b[key] ? new Date(b[key] as string).getTime() : 0;
          return sortConfig.direction === "asc" ? dateA - dateB : dateB - dateA;
        } else if (key === "hv") {
          // Tri par booléen
          const valueA = a[key] as boolean | undefined;
          const valueB = b[key] as boolean | undefined;
          return sortConfig.direction === "asc" 
            ? ((valueA === valueB) ? 0 : valueA ? 1 : -1)
            : ((valueA === valueB) ? 0 : valueA ? -1 : 1);
        } else {
          // Tri par texte
          const valueA = String(a[key] || '').toLowerCase();
          const valueB = String(b[key] || '').toLowerCase();
          return sortConfig.direction === "asc"
            ? valueA.localeCompare(valueB)
            : valueB.localeCompare(valueA);
        }
      });
    }
    
    setFilteredFamilles(filtered);
  }, [searchTerm, famillesData, sortConfig, selectedProfils]);

  const handleSort = (key: keyof FamilleAccueil) => {
    let direction: SortDirection = "asc";
    
    if (sortConfig.key === key) {
      if (sortConfig.direction === "asc") {
        direction = "desc";
      } else if (sortConfig.direction === "desc") {
        direction = null;
      }
    }
    
    setSortConfig({ key: direction ? key : "", direction });
  };

  const handleShowForm = (famille?: FamilleAccueil) => {
    if (famille) {
      setEditingFamille(famille);
    } else {
      setEditingFamille(null);
    }
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingFamille(null);
  };

  const handleSubmitForm = (data: any) => {
    if (editingFamille) {
      // Modification
      setFamillesData(prevFamilles =>
        prevFamilles.map(f => (f.id === editingFamille.id ? { ...f, ...data, id: f.id } : f))
      );
    } else {
      // Ajout
      setFamillesData(prevFamilles => [
        ...prevFamilles,
        { ...data, id: Date.now() } // Génère un ID simple pour la démo
      ]);
    }
    
    setShowForm(false);
    setEditingFamille(null);
  };

  const handleDeleteFamille = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette famille de vacances ?')) {
      setFamillesData(prevFamilles => prevFamilles.filter(f => f.id !== id));
    }
  };

  // Fonction pour obtenir la couleur du badge de profil
  const getProfilColor = (profilId: string): string => {
    const profilColors: Record<string, string> = {
      '3-6': 'bg-pink-100 text-pink-800',
      '7-10': 'bg-blue-100 text-blue-800',
      '11-14': 'bg-green-100 text-green-800',
      '15-17': 'bg-purple-100 text-purple-800'
    };
    
    return profilColors[profilId] || 'bg-gray-100 text-gray-800';
  };

  // Gestion du filtre par profil
  const handleProfilFilterChange = (profilId: string) => {
    setSelectedProfils(prev => {
      if (prev.includes(profilId)) {
        return prev.filter(id => id !== profilId);
      } else {
        return [...prev, profilId];
      }
    });
  };

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', marginLeft: '16rem' }}>
      {/* En-tête avec titre et recherche */}
      <div className="p-6">
        <h1 
          className="text-xl font-semibold mb-6" 
          style={{ color: '#9A8A7B' }}
        >
          Familles de vacances - Base de données
        </h1>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Rechercher une famille..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xs w-64"
            />
            
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium">Profils:</span>
              <div className="flex flex-wrap gap-1">
                {profilsOptions.map(profil => (
                  <button
                    key={profil.id}
                    onClick={() => handleProfilFilterChange(profil.id)}
                    className={`px-2 py-1 text-xs rounded-full transition-colors ${
                      selectedProfils.includes(profil.id)
                        ? getProfilColor(profil.id) + ' ring-2 ring-offset-1 ring-gray-400'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {profil.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <button
            onClick={() => handleShowForm()}
            className="text-white font-bold py-2 px-4 rounded whitespace-nowrap text-xs"
            style={{ backgroundColor: '#9A8A7B' }}
          >
            Ajouter une Famille
          </button>
        </div>
      </div>

      {/* Formulaire modal */}
      {showForm && (
        <FamilleAccueilForm 
          isOpen={showForm} 
          onClose={handleCloseForm} 
          onSubmit={handleSubmitForm} 
          initialData={editingFamille} 
        />
      )}

      {/* Tableau des familles - structure optimisée pour éviter le double scroll */}
      <div className="px-6" style={{ width: 'calc(100vw - 16rem)' }}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Nom
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Prénom
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Adresse
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Code Postal
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Ville
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Gare
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Capacité
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Statut
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                HV
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Fiche de Présentation
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Profils Souhaités
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase pb-2 pr-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {filteredFamilles.map((famille) => (
              <tr key={famille.id} className="border-t border-gray-200">
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.nom}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.prenom}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.adresse}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.codePostal}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.ville}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.gareReference}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap text-center">
                  {famille.capaciteAccueil}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${
                    famille.statut === 'Active' ? 'bg-green-100 text-green-800' : 
                    famille.statut === 'Inactive' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {famille.statut}
                  </span>
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${
                    famille.hv ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {famille.hv ? 'Oui' : 'Non'}
                  </span>
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  {famille.fichePresentation ? (
                    <a href="#" className="text-indigo-600 hover:text-indigo-900 text-xs">
                      Voir
                    </a>
                  ) : (
                    <span className="text-gray-400 text-xs">Non disponible</span>
                  )}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  <div className="flex flex-wrap gap-1">
                    {famille.profilsSouhaites?.map((profil) => (
                      <span
                        key={profil.id}
                        className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${getProfilColor(profil.id)}`}
                      >
                        {profil.label}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 pr-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleShowForm(famille)} 
                      className="text-indigo-600 hover:text-indigo-900 text-xs"
                    >
                      Modifier
                    </button>
                    <button 
                      onClick={() => handleDeleteFamille(famille.id)} 
                      className="text-red-600 hover:text-red-900 text-xs"
                    >
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FamillesVacancesPage;
