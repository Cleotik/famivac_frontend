import React, { useState, useEffect } from "react";
import EnfantForm from "./EnfantForm"; // Assurez-vous que le chemin est correct

interface Enfant {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
  inscripteur: string;
  sexe: "Masculin" | "Féminin" | "Autre";
  accueilComplexe: boolean;
}

// Type pour le tri
type SortDirection = "asc" | "desc" | null;
type SortConfig = {
  key: keyof Enfant | "";
  direction: SortDirection;
};

// Fonction pour calculer l'âge
const calculerAge = (dateNaissance: string): number => {
  const birthDate = new Date(dateNaissance);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

// Fonction pour formater la date au format JJ/MM/AAAA
const formaterDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

// Fonction pour convertir le sexe en format d'affichage
const formaterSexe = (sexe: string): { texte: string; couleur: string } => {
  if (sexe === "Masculin") {
    return { texte: "Garçon", couleur: "bg-blue-400 text-white" };
  } else if (sexe === "Féminin") {
    return { texte: "Fille", couleur: "bg-pink-400 text-white" };
  } else {
    return { texte: "Autre", couleur: "bg-purple-400 text-white" };
  }
};

// Fonction pour formater l'affichage de l'accueil complexe
const formaterAccueilComplexe = (accueilComplexe: boolean): { texte: string; couleur: string } => {
  if (accueilComplexe) {
    return { texte: "Oui", couleur: "bg-red-400 text-white" };
  } else {
    return { texte: "Non", couleur: "bg-green-400 text-white" };
  }
};

const initialEnfantsData: Enfant[] = [
  {
    id: 1,
    nom: "Dupont",
    prenom: "Jean",
    dateNaissance: "2015-06-10",
    inscripteur: "Mairie de Paris",
    sexe: "Masculin",
    accueilComplexe: false,
  },
  {
    id: 2,
    nom: "Martin",
    prenom: "Alice",
    dateNaissance: "2018-02-15",
    inscripteur: "Association Soleil",
    sexe: "Féminin",
    accueilComplexe: true,
  },
  {
    id: 3,
    nom: "Bernard",
    prenom: "Lucas",
    dateNaissance: "2016-11-20",
    inscripteur: "Mairie de Lyon",
    sexe: "Masculin",
    accueilComplexe: false,
  },
];

const EnfantsPage: React.FC = () => {
  const [enfantsData, setEnfantsData] = useState<Enfant[]>(initialEnfantsData);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEnfant, setEditingEnfant] = useState<Enfant | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredEnfants, setFilteredEnfants] = useState<Enfant[]>(initialEnfantsData);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: "", direction: null });

  // Filtrer les enfants en fonction du terme de recherche
  useEffect(() => {
    let filtered = [...enfantsData];
    
    // Filtre global de recherche
    if (searchTerm.trim() !== "") {
      const lowercasedSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (enfant) =>
          enfant.nom.toLowerCase().includes(lowercasedSearch) ||
          enfant.prenom.toLowerCase().includes(lowercasedSearch) ||
          enfant.inscripteur.toLowerCase().includes(lowercasedSearch) ||
          formaterDate(enfant.dateNaissance).includes(lowercasedSearch)
      );
    }
    
    // Tri
    if (sortConfig.key && sortConfig.direction) {
      filtered.sort((a, b) => {
        const key = sortConfig.key as keyof Enfant;
        
        if (key === "dateNaissance") {
          // Tri par date
          const dateA = new Date(a[key] as string).getTime();
          const dateB = new Date(b[key] as string).getTime();
          return sortConfig.direction === "asc" ? dateA - dateB : dateB - dateA;
        } else if (key === "accueilComplexe") {
          // Tri par booléen
          return sortConfig.direction === "asc" 
            ? (a[key] === b[key] ? 0 : a[key] ? 1 : -1)
            : (a[key] === b[key] ? 0 : a[key] ? -1 : 1);
        } else {
          // Tri par texte
          const valueA = String(a[key]).toLowerCase();
          const valueB = String(b[key]).toLowerCase();
          return sortConfig.direction === "asc"
            ? valueA.localeCompare(valueB)
            : valueB.localeCompare(valueA);
        }
      });
    }
    
    setFilteredEnfants(filtered);
  }, [searchTerm, enfantsData, sortConfig]);

  const handleSort = (key: keyof Enfant) => {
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

  const handleOpenForm = (enfant?: Enfant) => {
    setEditingEnfant(enfant);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingEnfant(undefined);
    setIsFormOpen(false);
  };

  const handleSubmitForm = (data: Omit<Enfant, 'id'> | Enfant) => {
    if (
      typeof data === "object" &&
      data !== null &&
      "id" in data &&
      typeof data.id === "number"
    ) {
      // Modification
      setEnfantsData((prevEnfants) =>
        prevEnfants.map((e) => (e.id === data.id ? { ...e, ...data } : e))
      );
    } else {
      // Ajout
      setEnfantsData((prevEnfants) => [
        ...prevEnfants,
        { ...data, id: Date.now() }, // Génère un ID simple pour la démo
      ]);
    }
    handleCloseForm();
  };

  const handleDeleteEnfant = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet enfant ?")) {
      setEnfantsData((prevEnfants) => prevEnfants.filter((e) => e.id !== id));
      console.log(`Supprimer enfant avec id: ${id}`);
    }
  };

  // Fonction pour afficher l'icône de tri
  const renderSortIcon = (key: keyof Enfant) => {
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
        Enfants - Base de données
      </h1>

      <div className="mb-4 flex justify-between items-center">
        <div>
          <input
            type="text"
            placeholder="Rechercher un enfant..."
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => handleOpenForm()} // Ouvre le formulaire pour un nouvel enfant
          className="text-white font-bold py-2 px-4 rounded"
          style={{ backgroundColor: '#9A8A7B' }}
        >
          Ajouter un Enfant
        </button>
      </div>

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
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('prenom')}>
                  Prénom {renderSortIcon('prenom')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('dateNaissance')}>
                  Date de Naissance {renderSortIcon('dateNaissance')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('dateNaissance')}>
                  Âge {renderSortIcon('dateNaissance')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('inscripteur')}>
                  Inscripteur {renderSortIcon('inscripteur')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('sexe')}>
                  Sexe {renderSortIcon('sexe')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('accueilComplexe')}>
                  Accueil Complexe {renderSortIcon('accueilComplexe')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredEnfants.map((enfant) => {
              const sexeFormate = formaterSexe(enfant.sexe);
              const accueilComplexeFormate = formaterAccueilComplexe(enfant.accueilComplexe);
              return (
                <tr key={enfant.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{enfant.nom}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{enfant.prenom}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formaterDate(enfant.dateNaissance)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{calculerAge(enfant.dateNaissance)} ans</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{enfant.inscripteur}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-sm font-semibold rounded-full ${sexeFormate.couleur}`}>
                      {sexeFormate.texte}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-sm font-semibold rounded-full ${accueilComplexeFormate.couleur}`}>
                      {accueilComplexeFormate.texte}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => handleOpenForm(enfant)} className="text-indigo-600 hover:text-indigo-900 mr-2">Modifier</button>
                    <button onClick={() => handleDeleteEnfant(enfant.id)} className="text-red-600 hover:text-red-900">Supprimer</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <EnfantForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitForm}
        initialData={editingEnfant}
      />
    </div>
  );
};

export default EnfantsPage;
