import { useState } from 'react';

export default function FiltersBar({ onFilter }) {
  const [status, setStatus] = useState('all');
  const [role, setRole] = useState('all');
  const [dateRange, setDateRange] = useState('7d');

  const apply = () => onFilter?.({ status, role, dateRange });

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-6 flex flex-wrap items-center gap-3">
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2 border rounded-lg">
        <option value="all">Tous les statuts</option>
        <option value="actif">Actif</option>
        <option value="inactif">Inactif</option>
        <option value="bloqué">Bloqué</option>
      </select>
      <select value={role} onChange={(e) => setRole(e.target.value)} className="px-3 py-2 border rounded-lg">
        <option value="all">Tous les rôles</option>
        <option value="admin">Admin</option>
        <option value="client">Client</option>
        <option value="fournisseur">Fournisseur</option>
        <option value="livreur">Livreur</option>
      </select>
      <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="px-3 py-2 border rounded-lg">
        <option value="7d">7 jours</option>
        <option value="30d">30 jours</option>
        <option value="90d">90 jours</option>
      </select>
      <button onClick={apply} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Filtrer</button>
      <div className="ml-auto flex items-center gap-2">
        <button className="px-3 py-2 rounded-lg border hover:bg-gray-50">Thème</button>
        <button className="px-3 py-2 rounded-lg border hover:bg-gray-50">Langue</button>
      </div>
    </div>
  );
}


