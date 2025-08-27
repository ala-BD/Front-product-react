import ProtectedRoute from '../../components/ProtectedRoute';

const data = [
  { id: 'c1', prenom: 'Sara', nom: 'Lemaire', email: 'sara.lemaire@example.com', statut: 'actif' },
  { id: 'c2', prenom: 'Mehdi', nom: 'Aziz', email: 'mehdi.aziz@example.com', statut: 'bloqué' },
  { id: 'c3', prenom: 'Noa', nom: 'Durand', email: 'noa.durand@example.com', statut: 'actif' },
];

export default function ClientList() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Liste des clients</h1>
          <a href="/client/add" className="px-3 py-2 rounded-lg bg-blue-600 text-white">Ajouter</a>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['Nom', 'Email', 'Statut', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {data.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">{r.prenom} {r.nom}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.email}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 text-xs rounded-full ${r.statut === 'actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{r.statut}</span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <a href={`/client/edit/${r.id}`} className="px-3 py-1 text-xs rounded bg-amber-500 text-white">Éditer</a>
                      <button className="px-3 py-1 text-xs rounded bg-red-600 text-white">Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}


