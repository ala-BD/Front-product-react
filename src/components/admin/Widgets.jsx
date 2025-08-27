export function TasksWidget() {
  const tasks = [
    { id: 1, title: 'Valider 5 nouveaux produits', done: false },
    { id: 2, title: 'Répondre aux tickets clients', done: true },
    { id: 3, title: 'Exporter le rapport hebdomadaire', done: false },
  ];
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Liste des tâches</h3>
      <ul className="space-y-3">
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center gap-3">
            <input type="checkbox" defaultChecked={t.done} className="w-4 h-4 rounded" />
            <span className={`text-sm ${t.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ActivityWidget() {
  const items = [
    { color: 'bg-emerald-400', label: 'Nouveau produit ajouté', time: 'Il y a 2 heures' },
    { color: 'bg-blue-400', label: 'Nouvelle commande reçue', time: 'Il y a 4 heures' },
    { color: 'bg-amber-400', label: 'Utilisateur inscrit', time: 'Il y a 6 heures' },
  ];
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Activité récente</h3>
      <div className="space-y-4">
        {items.map((i) => (
          <div key={i.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <div className={`w-2 h-2 ${i.color} rounded-full mr-3`}></div>
              <span className="text-sm text-gray-700">{i.label}</span>
            </div>
            <span className="text-xs text-gray-500">{i.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CalendarWidget() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendrier</h3>
      <div className="text-sm text-gray-600">Événements à venir: Réunion (Mar 12), Déploiement (Jeu 14)</div>
    </div>
  );
}


