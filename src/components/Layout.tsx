import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../pages/Sidebar';

interface LayoutProps {
  // Vous pouvez ajouter d'autres props si nécessaire
}

const Layout: React.FC<LayoutProps> = () => {
  // Récupérer l'utilisateur depuis le localStorage
  const userString = localStorage.getItem('user');
  let firstName = 'Utilisateur';
  let isAdmin = false;
  
  if (userString) {
    try {
      const userData = JSON.parse(userString);
      // Recherche élargie du prénom dans différentes propriétés possibles
      firstName = userData.firstName || userData.prenom || userData.name || 
                  userData.username || userData.displayName || firstName;
      // Vérifier si l'utilisateur est admin
      isAdmin = userData.isAdmin || userData.role === 'admin' || false;
    } catch (error) {
      console.error('Erreur lors de la lecture des informations utilisateur:', error);
    }
  }
  
  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="flex">
      <Sidebar firstName={firstName} isAdmin={isAdmin} handleLogout={handleLogout} />
      <div className="flex-1 ml-64 p-0"> {/* ml-64 correspond à la largeur de la sidebar (w-64), p-0 pour éviter les espaces */}
        <Outlet /> {/* C'est ici que le contenu des routes enfants sera rendu */}
      </div>
    </div>
  );
};

export default Layout;
