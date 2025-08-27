export default function KpiCards({ stats }) {
  const items = [
    { label: 'Utilisateurs', value: stats.totalUsers, color: 'from-blue-500 to-indigo-600', iconPath: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z' },
    { label: 'Revenus', value: `${stats.totalRevenue.toLocaleString()} €`, color: 'from-fuchsia-500 to-purple-600', iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1' },
    { label: 'Ventes', value: 324, color: 'from-emerald-500 to-teal-600', iconPath: 'M3 3v18h18M7 14l3 3 7-7' },
    { label: 'Conversions', value: '3.2%', color: 'from-amber-500 to-yellow-600', iconPath: 'M3 10h4l3 10 4-14 3 8h4' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {items.map((card) => (
        <div key={card.label} className="relative overflow-hidden rounded-2xl bg-white shadow group">
          <div className="absolute right-0 -top-8 h-24 w-24 rounded-full opacity-20 bg-gradient-to-br from-gray-200 to-gray-100 group-hover:scale-110 transition-transform" />
          <div className="p-6 flex items-center">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} text-white shadow`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.iconPath} />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{card.label}</p>
              <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


