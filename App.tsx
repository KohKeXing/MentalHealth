import React, { useState } from 'react';
import { View, MoodEntry } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MoodTracker from './components/MoodTracker';
import AIChat from './components/AIChat';
import Forum from './components/Forum';
import TherapyResources from './components/TherapyResources';
import { Menu, Phone } from 'lucide-react';

// Mock initial data
const INITIAL_MOOD_DATA: MoodEntry[] = [
  { id: '1', date: '2023-10-24T08:00:00', score: 4, note: 'Good sleep', tags: ['Sleep'] },
  { id: '2', date: '2023-10-25T09:00:00', score: 3, note: 'Busy work day', tags: ['Work'] },
  { id: '3', date: '2023-10-26T10:00:00', score: 5, note: 'Date night', tags: ['Social'] },
  { id: '4', date: '2023-10-27T08:00:00', score: 2, note: 'Feeling anxious', tags: ['Health'] },
  { id: '5', date: '2023-10-28T11:00:00', score: 4, note: 'Recovered well', tags: ['Exercise'] },
  { id: '6', date: '2023-10-29T14:00:00', score: 3, note: 'Average day', tags: ['Work'] },
  { id: '7', date: '2023-10-30T09:00:00', score: 4, note: 'Productive morning', tags: ['Work'] },
];

function App() {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [moodData, setMoodData] = useState<MoodEntry[]>(INITIAL_MOOD_DATA);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const addMoodEntry = (entry: MoodEntry) => {
    setMoodData(prev => [...prev, entry]);
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard moodData={moodData} onChangeView={setCurrentView} />;
      case View.MOOD_TRACKER:
        return <MoodTracker entries={moodData} addEntry={addMoodEntry} />;
      case View.AI_CHAT:
        return <AIChat />;
      case View.FORUM:
        return <Forum />;
      case View.RESOURCES:
        return <TherapyResources />;
      default:
        return <Dashboard moodData={moodData} onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-100 p-4 flex justify-between items-center md:hidden z-10">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-bold text-slate-800">MindfulPath</span>
          <div className="w-10"></div> {/* Spacer for center alignment */}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto pb-20 md:pb-0">
            {renderView()}
          </div>
        </main>

        {/* Sticky Crisis Button */}
        <div className="absolute bottom-6 right-6 z-40">
          <button 
            onClick={() => alert("Crisis Protocol Initiated: Dialing Emergency Services (911)...")}
            className="bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-200 rounded-full px-6 py-3 font-bold flex items-center gap-2 transition-transform hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            <span className="hidden md:inline">Get Help Now</span>
            <span className="md:hidden">SOS</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;