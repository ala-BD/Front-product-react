import ProtectedRoute from '../../components/ProtectedRoute';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/api';

const data = [
  { id: 'a1', prenom: 'Jean', nom: 'Dupont', email: 'jean.dupont@example.com', statut: 'actif' },
  { id: 'a2', prenom: 'Julie', nom: 'Moreau', email: 'julie.moreau@example.com', statut: 'actif' },
  { id: 'a3', prenom: 'Omar', nom: 'Benali', email: 'omar.benali@example.com', statut: 'inactif' },
];

export default function AdminList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        setLoading(true);
        const data = await adminService.getAdmins();
        setRows(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const remove = async (id) => {
    const ok = window.confirm('Confirmer la suppression de cet administrateur ?');
    if (!ok) return;
    try {
      await adminService.deleteAdmin(id);
      setRows((prev) => prev.filter((r) => r._id !== id && r.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Liste des administrateurs</h1>
          <a href="/admin/add" className="px-3 py-2 rounded-lg bg-blue-600 text-white">Ajouter</a>
        </div>
        {error && <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700">{error}</div>}
        {loading ? (
          <div className="p-4 text-gray-600">Chargement...</div>
        ) : (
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
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">{r.prenom || r.firstName} {r.nom || r.lastName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.email}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 text-xs rounded-full ${(r.statut || r.status) === 'actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>{r.statut || r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/edit/${r._id || r.id}`} className="px-3 py-1 text-xs rounded bg-amber-500 text-white">Éditer</Link>
                      <button onClick={() => remove(r._id || r.id)} className="px-3 py-1 text-xs rounded bg-red-600 text-white">Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </ProtectedRoute>
  );
}


