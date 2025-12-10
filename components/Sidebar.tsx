import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  Smile, 
  MessageCircleHeart, 
  Users, 
  Flower2, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const menuItems = [
    { id: View.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: View.MOOD_TRACKER, label: 'Mood Tracker', icon: Smile },
    { id: View.AI_CHAT, label: 'AI Counselor', icon: MessageCircleHeart },
    { id: View.FORUM, label: 'Community', icon: Users },
    { id: View.RESOURCES, label: 'Wellness Tools', icon: Flower2 },
  ];

  const handleNavClick = (view: View) => {
    setView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-white w-64 shadow-xl z-30 transform transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:shadow-none border-r border-slate-100
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center space-x-3 border-b border-slate-100">
          <div className="bg-teal-100 p-2 rounded-lg">
            <Flower2 className="w-6 h-6 text-teal-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">MindfulPath</h1>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-teal-50 text-teal-700 font-medium shadow-sm ring-1 ring-teal-100' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;