import { useMemo, useState } from 'react';

export default function DataTable({ rows }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    if (!query) return rows;
    return rows.filter((r) => Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()));
  }, [rows, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Utilisateurs</h3>
        <input value={query} onChange={(e) => { setPage(1); setQuery(e.target.value); }} placeholder="Rechercher..." className="px-3 py-2 border rounded-lg" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Nom', 'Email', 'Rôle', 'Statut', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {pageRows.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">{r.prenom} {r.nom}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{r.email}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-50 text-blue-700">{r.role}</span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 text-xs rounded-full ${r.statut === 'actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>{r.statut}</span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700">Voir</button>
                    <button className="px-3 py-1 text-xs rounded bg-amber-500 text-white hover:bg-amber-600">Éditer</button>
                    <button className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700">Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className="text-sm text-gray-600">Page {page} / {totalPages}</span>
        <div className="space-x-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 text-sm border rounded disabled:opacity-50">Précédent</button>
          <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 text-sm border rounded disabled:opacity-50">Suivant</button>
        </div>
      </div>
    </div>
  );
}


