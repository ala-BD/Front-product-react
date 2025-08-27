import ProtectedRoute from '../../components/ProtectedRoute';
import { useState } from 'react';

export default function FournisseurAdd() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', societe: '' });
  const [submitted, setSubmitted] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">Ajouter un fournisseur</h1>
        {submitted && <div className="p-4 mb-4 rounded-lg bg-emerald-50 text-emerald-700">Fournisseur simulé ajouté.</div>}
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
            <label className="block text-sm text-gray-700 mb-1">Société</label>
            <input name="societe" value={form.societe} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Ajouter</button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}


