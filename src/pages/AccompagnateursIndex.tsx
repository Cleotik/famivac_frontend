import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AccompagnateursBasePage from './AccompagnateursBasePage';
import AccompagnateursDisponibilitesPage from './AccompagnateursDisponibilitesPage';
import AccompagnateursRegionsPage from './AccompagnateursRegionsPage';

const AccompagnateursIndex: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="container mx-auto p-4">
      {/* Navigation entre les sous-pages */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <Link
            to="/accompagnateurs/base"
            className={`${
              currentPath.includes('/accompagnateurs/base')
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Base de données
          </Link>
          <Link
            to="/accompagnateurs/disponibilites"
            className={`${
              currentPath.includes('/accompagnateurs/disponibilites')
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Disponibilités
          </Link>
          <Link
            to="/accompagnateurs/regions"
            className={`${
              currentPath.includes('/accompagnateurs/regions')
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Régions d'origine
          </Link>
        </nav>
      </div>

      {/* Contenu des sous-pages */}
      <Routes>
        <Route path="base" element={<AccompagnateursBasePage />} />
        <Route path="disponibilites" element={<AccompagnateursDisponibilitesPage />} />
        <Route path="regions" element={<AccompagnateursRegionsPage />} />
        <Route path="*" element={<AccompagnateursBasePage />} />
      </Routes>
    </div>
  );
};

export default AccompagnateursIndex;
