import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import EnfantsPage from './pages/EnfantsPage';
import InscripteursPage from './pages/InscripteursPage';
import FamillesAccueilPage from './pages/FamillesAccueilPage';
import SejoursPage from './pages/SejoursPage';
import VoyagesPage from './pages/VoyagesPage';
import DepartsPage from './pages/DepartsPage';
import RetoursPage from './pages/RetoursPage';
import AccompagnateursIndex from './pages/AccompagnateursIndex';
import PlacesDisponiblesPage from './pages/PlacesDisponiblesPage';
import ArchivesPage from './pages/ArchivesPage';
import ReportingPage from './pages/ReportingPage';

// Composant pour gérer les routes protégées
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = localStorage.getItem('user');
  if (!user) {
    // Si non connecté, rediriger vers la page de connexion
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        {/* Routes protégées avec Layout */}
        <Route 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/enfants" element={<EnfantsPage />} />
          <Route path="/inscripteurs" element={<InscripteursPage />} />
          <Route path="/familles-accueil" element={<FamillesAccueilPage />} />
          <Route path="/places-disponibles" element={<PlacesDisponiblesPage />} />
          <Route path="/sejours" element={<SejoursPage />} />
          <Route path="/archives" element={<ArchivesPage />} />
          <Route path="/reporting" element={<ReportingPage />} />
          
          {/* Routes Voyages */}
          <Route path="/voyages" element={<VoyagesPage />} />
          <Route path="/voyages/departs" element={<DepartsPage />} />
          <Route path="/voyages/retours" element={<RetoursPage />} />
          
          {/* Routes Accompagnateurs */}
          <Route path="/accompagnateurs/*" element={<AccompagnateursIndex />} />
          
          {/* Routes à implémenter plus tard */}
          <Route path="/reporting" element={<div className="p-4">Page Reporting en construction</div>} />
          <Route path="/archives" element={<div className="p-4">Page Archives en construction</div>} />
          
          {/* Redirection par défaut */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

