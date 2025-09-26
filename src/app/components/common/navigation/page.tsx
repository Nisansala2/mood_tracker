import React from 'react';

interface NavigationProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setCurrentView }) => {
  return (
    <nav className="flex space-x-4 p-4 bg-gray-100">
      <button
        onClick={() => setCurrentView('calendar')}
        className={`px-4 py-2 ${currentView === 'calendar' ? 'bg-blue-500 text-white' : 'bg-white'}`}
      >
        Calendar
      </button>
      <button
        onClick={() => setCurrentView('analytics')}
        className={`px-4 py-2 ${currentView === 'analytics' ? 'bg-blue-500 text-white' : 'bg-white'}`}
      >
        Analytics
      </button>
    </nav>
  );
};

export default Navigation;
