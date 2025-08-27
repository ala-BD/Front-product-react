import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Notification() {
  const { error, clearError } = useAuth();
  const [notifications, setNotifications] = useState([]);

  // Ajouter une notification
  const addNotification = (message, type = 'info', duration = 5000) => {
    const id = Date.now();
    const notification = { id, message, type, duration };
    
    setNotifications(prev => [...prev, notification]);
    
    if (duration) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  };

  // Supprimer une notification
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Effacer toutes les notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Effacer les erreurs d'authentification
  useEffect(() => {
    if (error) {
      addNotification(error, 'error');
      clearError();
    }
  }, [error, clearError]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 border rounded-lg shadow-lg max-w-sm transition-all duration-300 ${
            getNotificationStyles(notification.type)
          }`}
        >
          <div className="flex items-start space-x-3">
            <span className="text-lg font-bold">{getNotificationIcon(notification.type)}</span>
            <div className="flex-1">
              <p className="text-sm font-medium">{notification.message}</p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      
      {notifications.length > 1 && (
        <button
          onClick={clearAllNotifications}
          className="w-full p-2 text-xs text-gray-500 hover:text-gray-700 bg-white rounded border"
        >
          Effacer tout
        </button>
      )}
    </div>
  );
}

// Styles des notifications
function getNotificationStyles(type) {
  switch (type) {
    case 'success':
      return 'bg-green-100 border-green-400 text-green-700';
    case 'error':
      return 'bg-red-100 border-red-400 text-red-700';
    case 'warning':
      return 'bg-yellow-100 border-yellow-400 text-yellow-700';
    case 'info':
      return 'bg-blue-100 border-blue-400 text-blue-700';
    default:
      return 'bg-gray-100 border-gray-400 text-gray-700';
  }
}

// Icônes des notifications
function getNotificationIcon(type) {
  switch (type) {
    case 'success':
      return '✓';
    case 'error':
      return '✕';
    case 'warning':
      return '⚠';
    case 'info':
      return 'ℹ';
    default:
      return '•';
  }
}
