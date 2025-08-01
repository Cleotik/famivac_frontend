import React, { useState, useEffect } from 'react';
import InscripteurForm from './InscripteurForm';

interface Inscripteur {
  id: number;
  nom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  telephone: string;
  email: string;
  contact: string;
}

// Type pour le tri
type SortDirection = "asc" | "desc" | null;
type SortConfig = {
  key: keyof Inscripteur | "";
  direction: SortDirection;
};

const InscripteursPage: React.FC = () => {
  const [inscripteursData, setInscripteursData] = useState<Inscripteur[]>([
    {
      id: 1,
      nom: "Mairie de Paris",
      adresse: "Place de l'Hôtel de Ville",
      codePostal: "75004",
      ville: "Paris",
      telephone: "01 42 76 40 40",
      email: "contact@paris.fr",
      contact: "Marie Dupont"
    },
    {
      id: 2,
      nom: "Association Soleil",
      adresse: "12 rue du Soleil",
      codePostal: "69001",
      ville: "Lyon",
      telephone: "04 72 00 00 00",
      email: "contact@soleil-asso.fr",
      contact: "Jean Martin"
    },
    {
      id: 3,
      nom: "Centre Social Horizon",
      adresse: "45 avenue de la Liberté",
      codePostal: "33000",
      ville: "Bordeaux",
      telephone: "05 56 00 00 00",
      email: "info@horizon-social.fr",
      contact: "Sophie Lefebvre"
    }
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInscripteur, setEditingInscripteur] = useState<Inscripteur | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredInscripteurs, setFilteredInscripteurs] = useState<Inscripteur[]>(inscripteursData);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: "", direction: null });

  // Filtrer et trier les inscripteurs
  useEffect(() => {
    let filtered = [...inscripteursData];
    
    // Filtre global de recherche
    if (searchTerm.trim() !== "") {
      const lowercasedSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (inscripteur) =>
          inscripteur.nom.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.adresse.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.codePostal.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.ville.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.telephone.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.email.toLowerCase().includes(lowercasedSearch) ||
          inscripteur.contact.toLowerCase().includes(lowercasedSearch)
      );
    }
    
    // Tri
    if (sortConfig.key && sortConfig.direction) {
      filtered.sort((a, b) => {
        const key = sortConfig.key as keyof Inscripteur;
        
        // Tri par texte
        const valueA = String(a[key]).toLowerCase();
        const valueB = String(b[key]).toLowerCase();
        return sortConfig.direction === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      });
    }
    
    setFilteredInscripteurs(filtered);
  }, [searchTerm, inscripteursData, sortConfig]);

  const handleSort = (key: keyof Inscripteur) => {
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

  const handleOpenForm = (inscripteur?: Inscripteur) => {
    setEditingInscripteur(inscripteur);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingInscripteur(undefined);
    setIsFormOpen(false);
  };

  const handleSubmitForm = (data: Omit<Inscripteur, 'id'> | Inscripteur) => {
    if ('id' in data) {
      // Modification
      setInscripteursData(prevInscripteurs =>
        prevInscripteurs.map(i => (i.id === data.id ? { ...i, ...data } : i))
      );
    } else {
      // Ajout
      setInscripteursData(prevInscripteurs => [
        ...prevInscripteurs,
        { ...data, id: Date.now() } // Génère un ID simple pour la démo
      ]);
    }
    handleCloseForm();
  };

  const handleDeleteInscripteur = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet inscripteur ?')) {
      setInscripteursData(prevInscripteurs => prevInscripteurs.filter(i => i.id !== id));
    }
  };

  // Fonction pour afficher l'icône de tri
  const renderSortIcon = (key: keyof Inscripteur) => {
    if (sortConfig.key !== key) {
      return <span className="text-gray-300">↕</span>;
    }
    
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <div className="container mx-auto p-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <h1 
        className="text-2xl font-semibold mb-4" 
        style={{ color: '#9A8A7B' }}
      >
        Inscripteurs - Base de données
      </h1>

      {/* Zone d'actions principales */}
      <div className="mb-4 flex justify-between items-center">
        <div>
          <input
            type="text"
            placeholder="Rechercher un inscripteur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="text-white font-bold py-2 px-4 rounded"
          style={{ backgroundColor: '#9A8A7B' }}
        >
          Ajouter un Inscripteur
        </button>
      </div>

      {/* Tableau des inscripteurs */}
      <div className="overflow-x-auto pb-4">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('nom')}>
                  Nom {renderSortIcon('nom')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('adresse')}>
                  Adresse {renderSortIcon('adresse')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('codePostal')}>
                  Code Postal {renderSortIcon('codePostal')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('ville')}>
                  Ville {renderSortIcon('ville')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('telephone')}>
                  Téléphone {renderSortIcon('telephone')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('email')}>
                  Email {renderSortIcon('email')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('contact')}>
                  Contact {renderSortIcon('contact')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredInscripteurs.map((inscripteur) => (
              <tr key={inscripteur.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.nom}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.adresse}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.codePostal}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.ville}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.telephone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{inscripteur.contact}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button onClick={() => handleOpenForm(inscripteur)} className="text-indigo-600 hover:text-indigo-900 mr-2">Modifier</button>
                  <button onClick={() => handleDeleteInscripteur(inscripteur.id)} className="text-red-600 hover:text-red-900">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <InscripteurForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitForm}
        initialData={editingInscripteur}
      />
    </div>
  );
};

export default InscripteursPage;
