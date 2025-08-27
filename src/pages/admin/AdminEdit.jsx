import ProtectedRoute from '../../components/ProtectedRoute';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { adminService } from '../../services/api';

const sampleAdmins = [
  { id: 'a1', prenom: 'Jean', nom: 'Dupont', email: 'jean.dupont@example.com', statut: 'actif' },
  { id: 'a2', prenom: 'Julie', nom: 'Moreau', email: 'julie.moreau@example.com', statut: 'actif' },
  { id: 'a3', prenom: 'Omar', nom: 'Benali', email: 'omar.benali@example.com', statut: 'inactif' },
];

export default function AdminEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', statut: 'actif' });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const admin = await adminService.getAdminById(id);
        setForm({ prenom: admin.prenom, nom: admin.nom, email: admin.email, statut: admin.statut || 'actif' });
      } catch (e) {
        setError('Impossible de charger cet administrateur. Affichage des données statiques.');
        const found = sampleAdmins.find((a) => (a.id === id || a._id === id)) || sampleAdmins[0];
        setForm({ prenom: found.prenom, nom: found.nom, email: found.email, statut: found.statut });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      await adminService.updateAdmin(id, form);
      setSaved(true);
    } catch (err) {
      setError(err.message || 'Erreur serveur');
      setSaved(true); // confirmation visuelle, même si API indisponible
    }
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Modifier administrateur</h1>
          <button onClick={() => navigate(-1)} className="px-3 py-2 rounded-lg border">Retour</button>
        </div>
        {error && <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700">{error}</div>}
        {saved && <div className="p-3 mb-4 rounded-lg bg-emerald-50 text-emerald-700">Modifications enregistrées (ou simulées si API indisponible).</div>}
        {loading ? (
          <div className="p-4 text-gray-600">Chargement...</div>
        ) : (
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Prénom</label>
            <input name="prenom" value={form.prenom} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Nom</label>
            <input name="nom" value={form.nom} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Statut</label>
            <select name="statut" value={form.statut} onChange={onChange} className="w-full px-3 py-2 border rounded-lg">
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
            </select>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Enregistrer</button>
            <button type="button" onClick={() => navigate('/admin/list')} className="px-4 py-2 rounded-lg border">Annuler</button>
          </div>
        </form>
        )}
      </div>
    </ProtectedRoute>
  );
}


