import ProtectedRoute from '../../components/ProtectedRoute';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../services/api';

export default function AdminAdd() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', mdp: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      setLoading(true);
      // Le backend exige role='admin'
      await adminService.createAdmin({ ...form, role: 'admin', statut: 'actif', permissions: [] });
      setSubmitted(true);
      setForm({ nom: '', prenom: '', email: '', mdp: '' });
      setTimeout(() => navigate('/admin/list'), 800);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">Ajouter un administrateur</h1>
        {submitted && (
          <div className="p-4 mb-4 rounded-lg bg-emerald-50 text-emerald-700">Administrateur ajouté avec succès.</div>
        )}
        {error && (
          <div className="p-4 mb-4 rounded-lg bg-red-50 text-red-700">{error}</div>
        )}
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Prénom</label>
            <input name="prenom" value={form.prenom} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Nom</label>
            <input name="nom" value={form.nom} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Mot de passe</label>
            <input type="password" name="mdp" value={form.mdp} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="md:col-span-2">
            <button type="submit" disabled={loading} className={`px-4 py-2 rounded-lg text-white ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}>{loading ? 'En cours...' : 'Ajouter'}</button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}


