import React, { useState } from 'react';
import { ComponentLibrary } from './components/ComponentLibrary';
import { Dashboard } from './components/Dashboard';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'library'>('dashboard');

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* View Switcher - Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setActiveView(activeView === 'dashboard' ? 'library' : 'dashboard')}
          className="bg-[#FFD700] text-black px-6 py-3 rounded-xl shadow-[0px_10px_30px_rgba(255,215,0,0.3)] hover:bg-[#FFD700]/90 transition-all duration-200 hover:scale-105"
        >
          {activeView === 'dashboard' ? '📚 View Component Library' : '🏠 View Dashboard'}
        </button>
      </div>

      {/* Render Active View */}
      {activeView === 'dashboard' ? <Dashboard /> : <ComponentLibrary />}
    </div>
  );
}

export default App;
