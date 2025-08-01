import React, { useState, useEffect } from 'react';

interface EnfantFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void; // Remplacer 'any' par un type plus spécifique plus tard
  initialData?: any; // Pour la modification
}

// Liste des inscripteurs (à remplacer par une vraie liste provenant d'une API)
const inscripteurs = [
  "Mairie de Paris",
  "Mairie de Lyon",
  "Association Soleil",
  "Association Les Aventuriers",
  "Foyer des Jeunes Talents",
  "Foyer des Petits Explorateurs",
  "Service Enfance et Famille",
  "Clair Logis"
];

const EnfantForm: React.FC<EnfantFormProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    inscripteur: '',
    sexe: 'Masculin',
    accueilComplexe: false,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || '',
        prenom: initialData.prenom || '',
        dateNaissance: initialData.dateNaissance || '',
        inscripteur: initialData.inscripteur || '',
        sexe: initialData.sexe || 'Masculin',
        accueilComplexe: initialData.accueilComplexe || false,
      });
    } else {
      // Réinitialiser pour un nouveau formulaire
      setFormData({
        nom: '',
        prenom: '',
        dateNaissance: '',
        inscripteur: '',
        sexe: 'Masculin',
        accueilComplexe: false,
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 
            className="text-lg font-semibold leading-6" 
            style={{ color: '#9A8A7B' }}
          >
            {initialData ? 'Modifier l\u2019enfant' : 'Ajouter un enfant'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="nom" className="block text-sm font-medium text-gray-700">Nom</label>
              <input type="text" name="nom" id="nom" value={formData.nom} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="prenom" className="block text-sm font-medium text-gray-700">Prénom</label>
              <input type="text" name="prenom" id="prenom" value={formData.prenom} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700">Date de Naissance</label>
              <input 
                type="date" 
                name="dateNaissance" 
                id="dateNaissance" 
                value={formData.dateNaissance} 
                onChange={handleChange} 
                required 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              />
            </div>
            <div>
              <label htmlFor="inscripteur" className="block text-sm font-medium text-gray-700">Inscripteur</label>
              <select 
                name="inscripteur" 
                id="inscripteur" 
                value={formData.inscripteur} 
                onChange={handleChange} 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                required
              >
                <option value="" disabled>Sélectionnez un inscripteur</option>
                {inscripteurs.map((inscripteur, index) => (
                  <option key={index} value={inscripteur}>{inscripteur}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sexe" className="block text-sm font-medium text-gray-700">Sexe</label>
              <select name="sexe" id="sexe" value={formData.sexe} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <option value="Masculin">Garçon</option>
                <option value="Féminin">Fille</option>
              </select>
            </div>
            <div className="flex items-center mt-4 md:mt-6">
              <input type="checkbox" name="accueilComplexe" id="accueilComplexe" checked={formData.accueilComplexe} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
              <label htmlFor="accueilComplexe" className="ml-2 block text-sm text-gray-900">Accueil Complexe</label>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Annuler
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 text-sm font-medium text-white border border-transparent rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{ backgroundColor: '#9A8A7B' }}
            >
              Valider
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnfantForm;
