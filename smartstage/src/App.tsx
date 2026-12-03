import { useEffect, useState } from 'react';
import img from "./img/logo.webp";
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';
import type { Stage } from './services/stageService';

export default function App() {
  const [stages, setStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [tri, setTri] = useState('recent');
  const [stageSelectionne, setStageSelectionne] = useState<Stage | null>(null);
  const [sup, setSup] = useState('');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [nouveauTitre, setNouveauTitre] = useState('');
  const [nouvelleVille, setNouvelleVille] = useState('Casablanca');
  const [nouvelleDescription, setNouvelleDescription] = useState('');

  useEffect(() => {
    async function chargerStages() {
      try {
        setStages(await getStages());
      } catch {
        setErreur('Impossible de charger les offres.');
      } finally {
        setLoading(false);
      }
    }
    chargerStages();
  }, []);

  async function supprimer(id: string | number) {
    const stageSupprime = stages.find((s) => s.id === id);
    setStages(stages.filter((s) => s.id !== id));
    if (stageSupprime) {
      setSup(`${stageSupprime.titre} a été supprimé avec succès.`);
    }
  }

  async function voirDetails(id: string | number) {
    const stage = await getStageById(id);
    setStageSelectionne(stage);
  }

  async function ajouterStage(e: React.FormEvent) {
    e.preventDefault();
    if (!nouveauTitre || !nouvelleDescription) return;

    const nouveauStage: Stage = {
      id: Date.now(),
      titre: nouveauTitre,
      ville: nouvelleVille,
      description: nouvelleDescription,
    };

    setStages([nouveauStage, ...stages]);
    setSup(`Le stage "${nouveauTitre}" a été ajouté avec succès !`);

    setNouveauTitre('');
    setNouvelleDescription('');
    setAfficherFormulaire(false);
  }

  const stagesFiltres = stages
    .filter((stage) => {
      const texte = recherche.toLowerCase();
      const correspondRecherche = stage.titre.toLowerCase().includes(texte);
      const correspondVille = ville === '' || stage.ville === ville;
      return correspondRecherche && correspondVille;
    })
    .sort((a, b) => {
      if (tri === 'alphabetique') {
        return a.titre.localeCompare(b.titre);
      }
      return Number(b.id) - Number(a.id);
    });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header img={img} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Plateforme de Stages</h1>
            <p className="mt-1 text-blue-100">Trouvez ou publiez votre prochaine opportunité professionnelle au Maroc.</p>
          </div>
          <button
            onClick={() => setAfficherFormulaire(!afficherFormulaire)}
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 shadow-md transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700"
          >
            {afficherFormulaire ? 'Fermer le formulaire' : '+ Ajouter une offre'}
          </button>
        </div>

        {sup && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 shadow-sm">
            <span className="font-medium">{sup}</span>
            <button onClick={() => setSup('')} className="text-emerald-600 hover:text-emerald-900 font-bold px-2">✕</button>
          </div>
        )}

        {afficherFormulaire && (
          <form onSubmit={ajouterStage} className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl transition-all">
            <h3 className="mb-6 text-xl font-bold text-slate-900">Créer une nouvelle offre de stage</h3>
            <div className="grid gap-5 sm:grid-cols-2 mb-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Titre du poste</label>
                <input
                  type="text"
                  placeholder="Ex: Développeur Full Stack React"
                  value={nouveauTitre}
                  onChange={(e) => setNouveauTitre(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Ville</label>
                <select
                  value={nouvelleVille}
                  onChange={(e) => setNouvelleVille(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white"
                >
                  <option value="Casablanca">Casablanca</option>
                  <option value="Rabat">Rabat</option>
                  <option value="Béni Mellal">Béni Mellal</option>
                </select>
              </div>
            </div>
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">Description détaillée</label>
              <textarea
                placeholder="Décrivez les missions, compétences requises et avantages..."
                value={nouvelleDescription}
                onChange={(e) => setNouvelleDescription(e.target.value)}
                required
                rows={4}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              ></textarea>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAfficherFormulaire(false)}
                className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-2.5 font-medium text-white shadow-md hover:bg-emerald-700 transition"
              >
                Publier l'offre
              </button>
            </div>
          </form>
        )}

        <div className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">Recherche</label>
            <input 
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher par titre..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">Filtrer par ville</label>
            <select 
              value={ville} 
              onChange={(e) => setVille(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">Toutes les villes</option>
              <option value="Casablanca">Casablanca</option>
              <option value="Rabat">Rabat</option>
              <option value="Béni Mellal">Béni Mellal</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">Trier par</label>
            <select 
              value={tri} 
              onChange={(e) => setTri(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="recent">Plus récentes</option>
              <option value="alphabetique">Ordre alphabétique</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-slate-600 font-medium">Chargement des offres...</span>
          </div>
        )}

        {erreur && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 font-medium shadow-sm">
            {erreur}
          </div>
        )}

        {!loading && !erreur && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                {stagesFiltres.length} offre{stagesFiltres.length > 1 ? 's' : ''} trouvée{stagesFiltres.length > 1 ? 's' : ''}
              </span>
              {(recherche || ville || tri !== 'recent') && (
                <button
                  onClick={() => { setRecherche(''); setVille(''); setTri('recent'); }}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>

            {stagesFiltres.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
                <p className="text-lg font-medium text-slate-700">Aucune offre ne correspond à vos critères.</p>
                <p className="mt-1 text-sm text-slate-500">Essayez de modifier vos filtres de recherche.</p>
              </div>
            ) : (
              <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stagesFiltres.map((stage) => (
                  <StageCard 
                    key={stage.id} 
                    stage={stage}
                    onVoirDetails={voirDetails} 
                    Supprimer={supprimer}
                  />
                ))}
              </section>
            )}
          </>
        )}

        {stageSelectionne && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl transition-all">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 mb-2">
                    {stageSelectionne.ville}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">{stageSelectionne.titre}</h3>
                </div>
                <button 
                  onClick={() => setStageSelectionne(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>
              <div className="py-6">
                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Description du poste</h4>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">{stageSelectionne.description}</p>
              </div>
              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button 
                  onClick={() => setStageSelectionne(null)}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 font-medium text-white hover:bg-slate-800 transition"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}