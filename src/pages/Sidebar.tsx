import React, { useState } from "react";
import { Link } from "react-router-dom";

interface SidebarProps {
  firstName: string; // Changé de username à firstName
  isAdmin: boolean; // Ajout d'une prop pour vérifier si l'utilisateur est admin
  handleLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ firstName, isAdmin, handleLogout }) => {
  const logoUrl = "/logo2.png";
  
  // État pour gérer les sous-menus dépliés
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  // Fonction pour basculer l'état d'expansion d'un élément
  const toggleExpand = (itemName: string) => {
    if (expandedItem === itemName) {
      setExpandedItem(null);
    } else {
      setExpandedItem(itemName);
    }
  };

  const menuItems = [
    { name: "Accueil", path: "/dashboard" },
    { name: "Enfants", path: "/enfants" },
    { name: "Inscripteurs", path: "/inscripteurs" },
    { name: "Familles de vacances", path: "/familles-accueil" },
    { name: "Séjours", path: "/sejours" },
    { name: "Places disponibles", path: "/places-disponibles" },
    { 
      name: "Voyages", 
      path: "/voyages",
      subItems: [
        { name: "Tableau de bord", path: "/voyages" },
        { name: "Départs", path: "/voyages/departs" },
        { name: "Retours", path: "/voyages/retours" }
      ]
    },
    { 
      name: "Accompagnateurs", 
      path: "/accompagnateurs",
      subItems: [
        { name: "Base de données", path: "/accompagnateurs/base" },
        { name: "Disponibilités", path: "/accompagnateurs/disponibilites" },
        { name: "Régions d'origine", path: "/accompagnateurs/regions" }
      ]
    },
    { name: "Reporting", path: "/reporting" },
    { name: "Archives", path: "/archives" }
  ];

  return (
    <div className="w-64 h-screen fixed top-0 left-0 flex flex-col shadow-lg" style={{ backgroundColor: '#8EB859', fontFamily: 'Montserrat, sans-serif' }}>
      {/* Logo et nom de l'application */}
      <div className="pt-6 pb-6 text-center">
        <img 
          src={logoUrl} 
          alt="Famivac Logo" 
          className="max-h-16 w-auto mx-auto object-contain" />
      </div>
      
      {/* Menu Items avec espacement ajusté */}
      <nav className="flex-grow mt-4">
        <ul className="px-4">
          {menuItems.map((item) => (
            <li key={item.name} className="mb-2">
              {item.subItems ? (
                <div>
                  <div 
                    className="flex items-center justify-between py-1.5 px-2 text-white hover:bg-opacity-20 hover:bg-white rounded-md transition-colors duration-200 cursor-pointer font-medium text-sm"
                    onClick={() => toggleExpand(item.name)}
                  >
                    <span>{item.name}</span>
                    <svg 
                      className={`w-3 h-3 transition-transform ${expandedItem === item.name ? 'transform rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {expandedItem === item.name && (
                    <ul className="ml-3 mt-0.5">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.name}>
                          <Link 
                            to={subItem.path} 
                            className="flex items-center py-1 px-2 text-white hover:bg-opacity-20 hover:bg-white rounded-md transition-colors duration-200 font-medium text-xs"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link 
                  to={item.path} 
                  className="flex items-center py-1.5 px-2 text-white hover:bg-opacity-20 hover:bg-white rounded-md transition-colors duration-200 font-medium text-sm"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Informations utilisateur et Déconnexion en bas - avec plus d'espace */}
      <div className="mt-auto border-t border-white border-opacity-20 px-4 py-4">
        <div className="p-1 text-center mb-2">
          <p className="text-xs text-white text-opacity-80">Connecté en tant que :</p>
          <p className="font-medium text-sm text-white">{firstName}</p>
        </div>
        <button 
          onClick={handleLogout} 
          className="w-full font-medium py-2 px-3 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-opacity-75 text-white text-sm mb-3"
          style={{ backgroundColor: '#9A8A7B' }}
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
