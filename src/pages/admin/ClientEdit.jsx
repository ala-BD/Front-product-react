import ProtectedRoute from '../../components/ProtectedRoute';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const sample = [
  { id: 'c1', prenom: 'Sara', nom: 'Lemaire', email: 'sara.lemaire@example.com', adresse: '1 rue des Fleurs', statut: 'actif' },
  { id: 'c2', prenom: 'Mehdi', nom: 'Aziz', email: 'mehdi.aziz@example.com', adresse: '12 avenue du Pont', statut: 'bloqué' },
];

export default function ClientEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', adresse: '', statut: 'actif' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const c = sample.find((x) => x.id === id) || sample[0];
    setForm({ prenom: c.prenom, nom: c.nom, email: c.email, adresse: c.adresse || '', statut: c.statut });
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => { e.preventDefault(); setSaved(true); };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Modifier client</h1>
          <button onClick={() => navigate(-1)} className="px-3 py-2 rounded-lg border">Retour</button>
        </div>
        {saved && <div className="p-3 mb-4 rounded-lg bg-emerald-50 text-emerald-700">Modifications simulées enregistrées.</div>}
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
            <label className="block text-sm text-gray-700 mb-1">Adresse</label>
            <input name="adresse" value={form.adresse} onChange={onChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Statut</label>
            <select name="statut" value={form.statut} onChange={onChange} className="w-full px-3 py-2 border rounded-lg">
              <option value="actif">Actif</option>
              <option value="bloqué">Bloqué</option>
            </select>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Enregistrer</button>
            <button type="button" onClick={() => navigate('/client/list')} className="px-4 py-2 rounded-lg border">Annuler</button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}


