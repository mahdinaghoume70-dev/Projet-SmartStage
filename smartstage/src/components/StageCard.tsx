export default function StageCard({ stage, onVoirDetails, Supprimer }) {
    return (
        <article className="rounded-xl border border-slate-200
bg-cyan-300 p-5 shadow shadow-emerald-500">
            <h3 className="text-lg text-center font-semibold text-slate-900">
                {stage.titre}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
                {stage.entreprise} — {stage.ville}
            </p>
            <p className="mt-2 text-sm">{stage.domaine}</p>
            <p className="mt-1 text-sm">Durée : {stage.duree}</p>
            <button onClick={() => onVoirDetails(stage.id)}
                className="mt-4 rounded-lg bg-blue-700 px-4 py-2
text-sm font-medium text-white hover:bg-blue-800">
                Voir les détails
            </button>
            
            <button onClick={() => Supprimer(stage.id)}
                className="mt-4 rounded-lg bg-red-700 mx-9 px-4 py-2
text-sm font-medium text-white hover:bg-blue-800">
                 Supprimer
            </button>
            

        </article>
    );
}