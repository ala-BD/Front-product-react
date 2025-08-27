import ProtectedRoute from '../../components/ProtectedRoute';

const data = [
  { id: 'f1', prenom: 'Leila', nom: 'Karim', email: 'leila.karim@example.com', societe: 'LK Supply', statut: 'actif' },
  { id: 'f2', prenom: 'Amine', nom: 'Haddad', email: 'amine.haddad@example.com', societe: 'AH Import', statut: 'actif' },
  { id: 'f3', prenom: 'Rim', nom: 'Nasser', email: 'rim.nasser@example.com', societe: 'RN Logistics', statut: 'inactif' },
];

export default function FournisseurList() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Liste des fournisseurs</h1>
          <a href="/fournisseur/add" className="px-3 py-2 rounded-lg bg-blue-600 text-white">Ajouter</a>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['Nom', 'Email', 'Société', 'Statut', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {data.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">{r.prenom} {r.nom}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.societe}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 text-xs rounded-full ${r.statut === 'actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>{r.statut}</span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <a href={`/fournisseur/edit/${r.id}`} className="px-3 py-1 text-xs rounded bg-amber-500 text-white">Éditer</a>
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


