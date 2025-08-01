import React, { useState, useEffect } from 'react';

interface ProfilSouhaite {
  id: string;
  label: string;
}

interface SexeAccepte {
  id: string;
  label: string;
}

type StatutFamille = 'Active' | 'Inactive' | 'Radiée';

interface FamilleAccueilFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: any;
}

const FamilleAccueilForm: React.FC<FamilleAccueilFormProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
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

  // Liste des principales gares de France
  const garesOptions = [
    'Gare de l\'Est (Paris)',
    'Gare de Lyon (Paris)',
    'Gare du Nord (Paris)',
    'Gare Montparnasse (Paris)',
    'Gare Saint-Lazare (Paris)',
    'Gare d\'Austerlitz (Paris)',
    'Gare de Bercy (Paris)',
    'Gare de Lyon Part-Dieu',
    'Gare de Lyon Perrache',
    'Gare de Marseille Saint-Charles',
    'Gare de Bordeaux Saint-Jean',
    'Gare de Lille Flandres',
    'Gare de Lille Europe',
    'Gare de Toulouse Matabiau',
    'Gare de Nantes',
    'Gare de Strasbourg',
    'Gare de Rennes',
    'Gare de Montpellier Saint-Roch',
    'Gare de Nice Ville',
    'Gare de Grenoble',
    'Gare de Metz',
    'Gare de Nancy',
    'Gare de Dijon',
    'Gare d\'Angers Saint-Laud',
    'Gare de Tours',
    'Gare de Clermont-Ferrand',
    'Gare de Rouen Rive Droite',
    'Gare du Mans',
    'Gare de Reims',
    'Gare d\'Avignon TGV'
  ].sort();

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    adresse: '',
    codePostal: '',
    ville: '',
    telephone: '',
    email: '',
    hv: false,
    gareReference: '',
    capaciteAccueil: 1,
    statut: 'Active' as StatutFamille,
    fichePresentation: '',
    profilsSouhaites: [] as ProfilSouhaite[],
    sexeAccepte: [] as SexeAccepte[]
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || '',
        prenom: initialData.prenom || '',
        dateNaissance: initialData.dateNaissance || '',
        adresse: initialData.adresse || '',
        codePostal: initialData.codePostal || '',
        ville: initialData.ville || '',
        telephone: initialData.telephone || '',
        email: initialData.email || '',
        hv: initialData.hv !== undefined ? initialData.hv : false,
        gareReference: initialData.gareReference || '',
        capaciteAccueil: initialData.capaciteAccueil || 1,
        statut: initialData.statut || 'Active',
        fichePresentation: initialData.fichePresentation || '',
        profilsSouhaites: initialData.profilsSouhaites || [],
        sexeAccepte: initialData.sexeAccepte || []
      });
    } else {
      // Réinitialiser pour un nouveau formulaire
      setFormData({
        nom: '',
        prenom: '',
        dateNaissance: '',
        adresse: '',
        codePostal: '',
        ville: '',
        telephone: '',
        email: '',
        hv: false,
        gareReference: '',
        capaciteAccueil: 1,
        statut: 'Active',
        fichePresentation: '',
        profilsSouhaites: [],
        sexeAccepte: []
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'capaciteAccueil') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else if (name === 'statut') {
      setFormData(prev => ({ ...prev, [name]: value as StatutFamille }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleProfilChange = (profilId: string) => {
    setFormData(prev => {
      const currentProfils = prev.profilsSouhaites || [];
      const profilExists = currentProfils.some(p => p.id === profilId);
      
      let newProfils;
      if (profilExists) {
        newProfils = currentProfils.filter(p => p.id !== profilId);
      } else {
        const profilToAdd = profilsOptions.find(p => p.id === profilId);
        if (profilToAdd) {
          newProfils = [...currentProfils, profilToAdd];
        } else {
          newProfils = currentProfils;
        }
      }
      
      return { ...prev, profilsSouhaites: newProfils };
    });
  };

  const handleSexeChange = (sexeId: string) => {
    setFormData(prev => {
      const currentSexes = prev.sexeAccepte || [];
      const sexeExists = currentSexes.some(s => s.id === sexeId);
      
      let newSexes;
      if (sexeExists) {
        newSexes = currentSexes.filter(s => s.id !== sexeId);
      } else {
        const sexeToAdd = sexeOptions.find(s => s.id === sexeId);
        if (sexeToAdd) {
          newSexes = [...currentSexes, sexeToAdd];
        } else {
          newSexes = currentSexes;
        }
      }
      
      return { ...prev, sexeAccepte: newSexes };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculer l'âge à partir de la date de naissance
    let age: number | undefined = undefined;
    if (formData.dateNaissance) {
      const birthDate = new Date(formData.dateNaissance);
      const today = new Date();
      age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
    }
    
    const updatedFormData = {
      ...formData,
      age
    };
    
    onSubmit(updatedFormData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <div className="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 
            className="text-lg font-semibold leading-6" 
            style={{ color: '#9A8A7B' }}
          >
            {initialData ? 'Modifier la famille d\'accueil' : 'Ajouter une famille d\'accueil'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </button>
        </div>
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
              <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700">Date de naissance</label>
              <input 
                type="date" 
                name="dateNaissance" 
                id="dateNaissance" 
                value={formData.dateNaissance} 
                onChange={handleChange} 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              />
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
              <label htmlFor="telephone" className="block text-sm font-medium text-gray-700">Téléphone</label>
              <input type="tel" name="telephone" id="telephone" value={formData.telephone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="gareReference" className="block text-sm font-medium text-gray-700">Gare de référence</label>
              <select 
                name="gareReference" 
                id="gareReference" 
                value={formData.gareReference} 
                onChange={handleChange} 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="">Sélectionner une gare</option>
                {garesOptions.map(gare => (
                  <option key={gare} value={gare}>{gare}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="capaciteAccueil" className="block text-sm font-medium text-gray-700">Capacité d'accueil</label>
              <input type="number" name="capaciteAccueil" id="capaciteAccueil" min="1" max="10" value={formData.capaciteAccueil} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label htmlFor="statut" className="block text-sm font-medium text-gray-700">Statut</label>
              <select 
                name="statut" 
                id="statut" 
                value={formData.statut} 
                onChange={handleChange} 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                {statutOptions.map(statut => (
                  <option key={statut} value={statut}>{statut}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="fichePresentation" className="block text-sm font-medium text-gray-700">Fiche de présentation (PNG)</label>
              <input 
                type="file" 
                name="fichePresentation" 
                id="fichePresentation" 
                accept=".png" 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
              />
              {formData.fichePresentation && (
                <p className="mt-1 text-sm text-gray-500">Fichier actuel: {formData.fichePresentation}</p>
              )}
            </div>
            <div className="flex items-center mt-4">
              <input type="checkbox" name="hv" id="hv" checked={formData.hv} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
              <label htmlFor="hv" className="ml-2 block text-sm text-gray-900">Hors Vacances (HV)</label>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Profils souhaités</label>
            <div className="flex flex-wrap gap-2">
              {profilsOptions.map(profil => (
                <div key={profil.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`profil-${profil.id}`}
                    checked={formData.profilsSouhaites?.some(p => p.id === profil.id) || false}
                    onChange={() => handleProfilChange(profil.id)}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor={`profil-${profil.id}`} className="ml-2 mr-4 text-sm text-gray-900">{profil.label}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Sexe accepté</label>
            <div className="flex flex-wrap gap-2">
              {sexeOptions.map(sexe => (
                <div key={sexe.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`sexe-${sexe.id}`}
                    checked={formData.sexeAccepte?.some(s => s.id === sexe.id) || false}
                    onChange={() => handleSexeChange(sexe.id)}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor={`sexe-${sexe.id}`} className="ml-2 mr-4 text-sm text-gray-900">{sexe.label}</label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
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

export default FamilleAccueilForm;
