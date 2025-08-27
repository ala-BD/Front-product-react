import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

export function SalesOverview() {
  const data = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'],
    datasets: [
      { label: 'Ventes', data: [12, 19, 15, 25, 22, 30, 28], borderColor: 'rgb(59,130,246)', backgroundColor: 'rgba(59,130,246,0.2)', tension: 0.3, fill: true },
      { label: 'Revenus', data: [9, 14, 12, 20, 18, 26, 24], borderColor: 'rgb(168,85,247)', backgroundColor: 'rgba(168,85,247,0.2)', tension: 0.3, fill: true },
    ],
  };
  const options = { responsive: true, plugins: { legend: { position: 'top' } }, interaction: { mode: 'nearest', intersect: false }, maintainAspectRatio: false };
  return <div className="h-64"><Line data={data} options={options} /></div>;
}

export function CategoryDistribution() {
  const data = {
    labels: ['Électronique', 'Maison', 'Sport', 'Mode'],
    datasets: [
      { data: [35, 25, 20, 20], backgroundColor: ['rgba(59,130,246,0.8)','rgba(16,185,129,0.8)','rgba(245,158,11,0.8)','rgba(168,85,247,0.8)'], borderWidth: 0 },
    ],
  };
  const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } };
  return <div className="h-64"><Doughnut data={data} options={options} /></div>;
}

export function WeeklyOrders() {
  const data = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [{ label: 'Commandes', data: [24, 18, 32, 27, 35, 40, 22], backgroundColor: 'rgba(16,185,129,0.6)', borderRadius: 6 }],
  };
  const options = { responsive: true, plugins: { legend: { position: 'top' } }, maintainAspectRatio: false, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(0,0,0,0.05)' } } } };
  return <div className="h-72"><Bar data={data} options={options} /></div>;
}


