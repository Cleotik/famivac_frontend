import React, { useState } from 'react';

interface Accompagnateur {
  id: number;
  nom: string;
  prenom: string;
  photo?: string;
  region: string;
}

const AccompagnateursRegionsPage: React.FC = () => {
  // État pour stocker les données des accompagnateurs par région
  const [accompagnateurs, setAccompagnateurs] = useState<Accompagnateur[]>([
    { id: 1, nom: "Balde", prenom: "Joël", region: "Paris" },
    { id: 2, nom: "Amara", prenom: "Youssef", region: "Lille" },
    { id: 3, nom: "Patry", prenom: "Karine", region: "Abbeville" },
    { id: 4, nom: "Ternois", prenom: "Jérôme", region: "Saint-Quentin" },
    { id: 5, nom: "Venet", prenom: "Mathis", region: "Reims" }
  ]);

  // Liste des régions disponibles
  const regions = [
    { id: "non-categorise", nom: "Non catégorisé", couleur: "bg-gray-100" },
    { id: "lille", nom: "Lille", couleur: "bg-blue-100" },
    { id: "abbeville", nom: "Abbeville", couleur: "bg-cyan-100" },
    { id: "paris", nom: "Paris", couleur: "bg-green-100" },
    { id: "saint-quentin", nom: "Saint-Quentin", couleur: "bg-green-100" },
    { id: "reims", nom: "Reims", couleur: "bg-yellow-100" },
    { id: "epernay", nom: "Epernay", couleur: "bg-orange-100" }
  ];

  // État pour le drag and drop
  const [draggedAccompagnateur, setDraggedAccompagnateur] = useState<Accompagnateur | null>(null);

  // Fonction pour obtenir les accompagnateurs par région
  const getAccompagnateursByRegion = (region: string) => {
    return accompagnateurs.filter(acc => 
      acc.region.toLowerCase() === region.toLowerCase() || 
      (region === "non-categorise" && !acc.region)
    );
  };

  // Fonction pour compter les accompagnateurs par région
  const countAccompagnateursByRegion = (region: string) => {
    return getAccompagnateursByRegion(region).length;
  };

  // Gestionnaires pour le drag and drop
  const handleDragStart = (accompagnateur: Accompagnateur) => {
    setDraggedAccompagnateur(accompagnateur);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetRegion: string) => {
    e.preventDefault();
    
    if (draggedAccompagnateur) {
      // Mettre à jour la région de l'accompagnateur
      setAccompagnateurs(prev => 
        prev.map(acc => 
          acc.id === draggedAccompagnateur.id 
            ? { ...acc, region: targetRegion } 
            : acc
        )
      );
      
      setDraggedAccompagnateur(null);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold">Accompagnateurs</h1>
          <span className="text-gray-500">Régions d'origine</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            Trier
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
            Filtre
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Grouper
          </button>
        </div>
      </div>

      {/* Vue Kanban des régions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {regions.map(region => (
          <div 
            key={region.id} 
            className="bg-white rounded shadow"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, region.nom)}
          >
            <div className={`${region.couleur} p-3 rounded-t flex justify-between items-center`}>
              <span className="font-medium">{region.nom}</span>
              <span className="bg-white px-2 py-0.5 rounded-full text-xs">
                {countAccompagnateursByRegion(region.nom)}
              </span>
            </div>
            <div className="p-3 min-h-[100px]">
              {getAccompagnateursByRegion(region.nom).map(acc => (
                <div 
                  key={acc.id}
                  className="bg-white border rounded p-3 mb-2 cursor-move"
                  draggable
                  onDragStart={() => handleDragStart(acc)}
                >
                  <div className="flex items-center">
                    {acc.photo ? (
                      <img src={acc.photo} alt={`${acc.prenom} ${acc.nom}`} className="w-8 h-8 rounded-full mr-2" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                        <span className="text-xs font-medium text-gray-600">
                          {acc.prenom.charAt(0)}{acc.nom.charAt(0)}
                        </span>
                      </div>
                    )}
                    <span>{acc.prenom} {acc.nom}</span>
                  </div>
                </div>
              ))}
              {countAccompagnateursByRegion(region.nom) === 0 && (
                <div className="text-center text-gray-400 py-4">
                  <p>Aucun accompagnateur</p>
                  <p className="text-xs">Déposez un accompagnateur ici</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Instructions pour l'utilisateur */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-700">
        <p className="font-medium mb-1">Astuce :</p>
        <p>Vous pouvez faire glisser les accompagnateurs d'une région à une autre pour les réorganiser.</p>
      </div>

      {/* Légende des régions */}
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2">Légende des régions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {regions.map(region => (
            <div key={region.id} className="flex items-center">
              <div className={`w-4 h-4 rounded-full ${region.couleur} mr-2`}></div>
              <span>{region.nom}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccompagnateursRegionsPage;
