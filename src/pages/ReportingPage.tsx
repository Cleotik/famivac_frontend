import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

// Types pour les données
interface MetriqueGenerale {
  nom: string;
  valeur: number;
  evolution: number; // pourcentage d'évolution par rapport à la période précédente
  couleur: string;
}

interface DonneeTemporelle {
  periode: string;
  valeur: number;
}

interface DonneeCamembert {
  nom: string;
  valeur: number;
  couleur: string;
}

interface DonneeVacances {
  periode: string;
  nombre: number;
  couleur: string;
}

interface DonneeRegion {
  region: string;
  enfants: number;
  familles: number;
}

const ReportingPage: React.FC = () => {
  // États pour les filtres
  const [periodeFiltre, setPeriodeFiltre] = useState<string>('annee');
  const [anneeFiltre, setAnneeFiltre] = useState<number>(2024);

  // États pour les données
  const [metriquesGenerales, setMetriquesGenerales] = useState<MetriqueGenerale[]>([]);
  const [evolutionEnfants, setEvolutionEnfants] = useState<DonneeTemporelle[]>([]);
  const [evolutionCA, setEvolutionCA] = useState<DonneeTemporelle[]>([]);
  const [evolutionFrais, setEvolutionFrais] = useState<DonneeTemporelle[]>([]);
  const [repartitionFamilles, setRepartitionFamilles] = useState<DonneeCamembert[]>([]);
  const [enfantsParVacances, setEnfantsParVacances] = useState<DonneeVacances[]>([]);
  const [repartitionGeographique, setRepartitionGeographique] = useState<DonneeRegion[]>([]);
  const [dureeSejoursMoyenne, setDureeSejoursMoyenne] = useState<DonneeTemporelle[]>([]);

  // Couleurs pour les graphiques
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#8dd1e1'];
  const COLORS_VACANCES: Record<string, string> = {
    'Hiver': '#92d3f5',
    'Printemps': '#a8df8e',
    'Été': '#ffdd95',
    'Toussaint': '#ffb347',
    'Noël': '#ff6961'
  };

  // Fonction pour générer des données simulées
  const genererDonneesSimulees = () => {
    // Métriques générales
    const metriques = [
      { nom: "Enfants accueillis", valeur: 423, evolution: 12, couleur: '#0088FE' },
      { nom: "Chiffre d'affaires", valeur: 256800, evolution: 8, couleur: '#00C49F' },
      { nom: "Familles inscrites", valeur: 187, evolution: 5, couleur: '#FFBB28' },
      { nom: "Inscripteurs actifs", valeur: 42, evolution: -2, couleur: '#FF8042' }
    ];
    setMetriquesGenerales(metriques);

    // Évolution du nombre d'enfants accueillis
    const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const enfantsData = mois.map((mois, index) => ({
      periode: mois,
      valeur: Math.floor(Math.random() * 50) + 20 + (index === 6 || index === 7 ? 80 : 0) // Plus d'enfants en été
    }));
    setEvolutionEnfants(enfantsData);

    // Évolution du chiffre d'affaires
    const caData = mois.map((mois, index) => ({
      periode: mois,
      valeur: (Math.floor(Math.random() * 20000) + 10000) + (index === 6 || index === 7 ? 40000 : 0) // Plus de CA en été
    }));
    setEvolutionCA(caData);

    // Évolution des frais d'exploitation
    const fraisData = mois.map((mois) => ({
      periode: mois,
      valeur: Math.floor(Math.random() * 8000) + 12000
    }));
    setEvolutionFrais(fraisData);

    // Répartition des familles
    const famillesData = [
      { nom: "Familles actives", valeur: 124, couleur: '#00C49F' },
      { nom: "Familles inactives", valeur: 63, couleur: '#FF8042' }
    ];
    setRepartitionFamilles(famillesData);

    // Enfants par période de vacances
    const vacancesData = [
      { periode: "Hiver", nombre: 68, couleur: COLORS_VACANCES['Hiver'] },
      { periode: "Printemps", nombre: 75, couleur: COLORS_VACANCES['Printemps'] },
      { periode: "Été", nombre: 187, couleur: COLORS_VACANCES['Été'] },
      { periode: "Toussaint", nombre: 52, couleur: COLORS_VACANCES['Toussaint'] },
      { periode: "Noël", nombre: 41, couleur: COLORS_VACANCES['Noël'] }
    ];
    setEnfantsParVacances(vacancesData);

    // Répartition géographique
    const regionsData = [
      { region: "Île-de-France", enfants: 87, familles: 32 },
      { region: "Auvergne-Rhône-Alpes", enfants: 65, familles: 28 },
      { region: "Nouvelle-Aquitaine", enfants: 58, familles: 24 },
      { region: "Occitanie", enfants: 52, familles: 22 },
      { region: "Hauts-de-France", enfants: 48, familles: 19 },
      { region: "Grand Est", enfants: 45, familles: 18 },
      { region: "Provence-Alpes-Côte d'Azur", enfants: 42, familles: 17 },
      { region: "Autres régions", enfants: 26, familles: 27 }
    ];
    setRepartitionGeographique(regionsData);

    // Durée moyenne des séjours
    const dureeData = mois.map((mois) => ({
      periode: mois,
      valeur: Math.floor(Math.random() * 5) + 10 // Entre 10 et 15 jours
    }));
    setDureeSejoursMoyenne(dureeData);
  };

  // Charger les données au chargement de la page
  useEffect(() => {
    genererDonneesSimulees();
  }, [periodeFiltre, anneeFiltre]);

  // Formater les valeurs monétaires
  const formatMonetaire = (valeur: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(valeur);
  };

  // Formater les pourcentages
  const formatPourcentage = (valeur: number) => {
    return `${valeur > 0 ? '+' : ''}${valeur}%`;
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord - Reporting</h1>

      {/* Filtres */}
      <div className="mb-6 flex items-center space-x-4 bg-gray-100 p-4 rounded-lg">
        <div>
          <label htmlFor="periode" className="block text-sm font-medium text-gray-700 mb-1">Période</label>
          <select
            id="periode"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={periodeFiltre}
            onChange={(e) => setPeriodeFiltre(e.target.value)}
          >
            <option value="mois">Mois en cours</option>
            <option value="trimestre">Trimestre en cours</option>
            <option value="annee">Année en cours</option>
          </select>
        </div>
        <div>
          <label htmlFor="annee" className="block text-sm font-medium text-gray-700 mb-1">Année</label>
          <select
            id="annee"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={anneeFiltre}
            onChange={(e) => setAnneeFiltre(parseInt(e.target.value))}
          >
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
        </div>
        <button 
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md mt-5"
          onClick={() => genererDonneesSimulees()}
        >
          Actualiser
        </button>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metriquesGenerales.map((metrique, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-md border-l-4" style={{ borderLeftColor: metrique.couleur }}>
            <h3 className="text-lg font-semibold text-gray-700">{metrique.nom}</h3>
            <div className="flex items-end justify-between mt-2">
              <div className="text-2xl font-bold">
                {metrique.nom.includes("Chiffre") ? formatMonetaire(metrique.valeur) : metrique.valeur}
              </div>
              <div className={`text-sm font-medium ${metrique.evolution >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPourcentage(metrique.evolution)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Graphiques principaux - première ligne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Évolution du nombre d'enfants accueillis */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Évolution du nombre d'enfants accueillis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={evolutionEnfants}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`${value} enfants`, 'Nombre']} />
                <Legend />
                <Area type="monotone" dataKey="valeur" name="Enfants" stroke="#0088FE" fill="#0088FE" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Évolution du chiffre d'affaires */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Évolution du chiffre d'affaires</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={evolutionCA}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis />
                <Tooltip formatter={(value: number) => [formatMonetaire(value), "CA"]} />
                <Legend />
                <Line type="monotone" dataKey="valeur" name="CA" stroke="#00C49F" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Graphiques principaux - deuxième ligne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Répartition des familles */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Répartition des familles</h3>
          <div className="h-80 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={repartitionFamilles}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="valeur"
                  nameKey="nom"
                  label={({ name, percent }: { name: string, percent: number }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {repartitionFamilles.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.couleur} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`${value} familles`, '']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center mt-2">
              <p className="text-sm text-gray-600">Total: {repartitionFamilles.reduce((sum, item) => sum + item.valeur, 0)} familles</p>
            </div>
          </div>
        </div>

        {/* Nombre d'enfants par période de vacances */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Nombre d'enfants par période de vacances</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={enfantsParVacances}
                margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`${value} enfants`, 'Nombre']} />
                <Legend />
                <Bar dataKey="nombre" name="Enfants" fill="#8884d8">
                  {enfantsParVacances.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.couleur} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Graphiques supplémentaires - troisième ligne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Frais d'exploitation vs Chiffre d'affaires */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Frais d'exploitation vs Chiffre d'affaires</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={evolutionCA.map((item, index) => ({
                  periode: item.periode,
                  ca: item.valeur,
                  frais: evolutionFrais[index]?.valeur || 0
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis />
                <Tooltip formatter={(value: number) => [formatMonetaire(value), '']} />
                <Legend />
                <Line type="monotone" dataKey="ca" name="Chiffre d'affaires" stroke="#00C49F" strokeWidth={2} />
                <Line type="monotone" dataKey="frais" name="Frais d'exploitation" stroke="#FF8042" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Répartition géographique */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Répartition géographique</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={repartitionGeographique}
                margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                layout="vertical"
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="region" type="category" width={150} />
                <Tooltip />
                <Legend />
                <Bar dataKey="enfants" name="Enfants" fill="#0088FE" />
                <Bar dataKey="familles" name="Familles" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Graphiques supplémentaires - quatrième ligne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Durée moyenne des séjours */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Durée moyenne des séjours (jours)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dureeSejoursMoyenne}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis domain={[0, 'dataMax + 5']} />
                <Tooltip formatter={(value: number) => [`${value} jours`, 'Durée moyenne']} />
                <Legend />
                <Line type="monotone" dataKey="valeur" name="Durée moyenne" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Taux d'occupation des familles */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Taux d'occupation des familles</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={evolutionEnfants.map((item, index) => ({
                  periode: item.periode,
                  taux: Math.min(95, Math.max(30, Math.floor(Math.random() * 40) + 40)) // Entre 40% et 80%
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periode" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value: number) => [`${value}%`, 'Taux d\'occupation']} />
                <Legend />
                <Area type="monotone" dataKey="taux" name="Taux d'occupation" stroke="#FFBB28" fill="#FFBB28" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Informations supplémentaires */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Informations supplémentaires</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border rounded-md p-3">
            <h4 className="font-medium text-gray-700">Taux de satisfaction</h4>
            <div className="flex items-center mt-2">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-green-600 h-4 rounded-full" style={{ width: '87%' }}></div>
              </div>
              <span className="ml-2 font-semibold">87%</span>
            </div>
          </div>
          <div className="border rounded-md p-3">
            <h4 className="font-medium text-gray-700">Taux de renouvellement</h4>
            <div className="flex items-center mt-2">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-blue-600 h-4 rounded-full" style={{ width: '62%' }}></div>
              </div>
              <span className="ml-2 font-semibold">62%</span>
            </div>
          </div>
          <div className="border rounded-md p-3">
            <h4 className="font-medium text-gray-700">Taux de croissance annuel</h4>
            <div className="flex items-center mt-2">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-yellow-500 h-4 rounded-full" style={{ width: '8%' }}></div>
              </div>
              <span className="ml-2 font-semibold">8%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Note de bas de page */}
      <div className="text-sm text-gray-500 italic">
        <p>Note: Les données financières présentées sont des estimations et seront mises à jour lorsque le module financier sera disponible.</p>
      </div>
    </div>
  );
};

export default ReportingPage;