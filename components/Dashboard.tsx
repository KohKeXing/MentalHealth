import React from 'react';
import { View, MoodEntry } from '../types';
import { TrendingUp, Calendar, ArrowRight, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

interface DashboardProps {
  moodData: MoodEntry[];
  onChangeView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ moodData, onChangeView }) => {
  const latestMood = moodData[moodData.length - 1];
  
  // Prepare data for mini chart
  const chartData = moodData.slice(-7).map(entry => ({
    name: new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' }),
    score: entry.score
  }));

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{getGreeting()}, Alex</h2>
          <p className="text-slate-500">Your mental wellness journey continues today.</p>
        </div>
        <button 
          onClick={() => onChangeView(View.AI_CHAT)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full font-medium shadow-lg shadow-teal-200 transition-all flex items-center gap-2"
        >
          <Activity className="w-4 h-4" />
          Talk to Counselor
        </button>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Mood Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 md:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-500" />
              Mood Trends (Last 7 Days)
            </h3>
            <button 
              onClick={() => onChangeView(View.MOOD_TRACKER)}
              className="text-sm text-teal-600 hover:underline font-medium"
            >
              Log today
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#0d9488" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Tasks / Widget */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-500" />
            Today's Plan
          </h3>
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">1</div>
              <div>
                <p className="font-medium text-slate-800">Morning Check-in</p>
                <p className="text-xs text-slate-500">Completed</p>
              </div>
            </div>
            <div 
              onClick={() => onChangeView(View.RESOURCES)}
              className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">2</div>
              <div>
                <p className="font-medium text-slate-800">5-min Meditation</p>
                <p className="text-xs text-slate-500">Suggested</p>
              </div>
            </div>
            <div 
              onClick={() => onChangeView(View.FORUM)}
              className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</div>
              <div>
                <p className="font-medium text-slate-800">Community Support</p>
                <p className="text-xs text-slate-500">Read new posts</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => onChangeView(View.RESOURCES)}
            className="mt-6 w-full py-2 flex items-center justify-center gap-2 text-slate-600 hover:text-teal-600 transition-colors text-sm font-medium border-t border-slate-100"
          >
            View all activities <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recommended for You */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4">Recommended For You</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            onClick={() => onChangeView(View.AI_CHAT)}
            className="bg-gradient-to-br from-teal-500 to-teal-600 p-6 rounded-2xl text-white cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg mb-1">Feeling Overwhelmed?</h4>
            <p className="text-teal-50 text-sm mb-4">Our AI Counselor is here to listen and help you decompress immediately.</p>
            <span className="text-xs font-bold uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">Start Chat</span>
          </div>

          <div 
            onClick={() => onChangeView(View.RESOURCES)}
            className="bg-white p-6 rounded-2xl border border-slate-100 cursor-pointer hover:shadow-lg transition-all"
          >
             <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg text-slate-800 mb-1">Anxiety Toolkit</h4>
            <p className="text-slate-500 text-sm">Access grounding techniques and breathing exercises curated for high-stress moments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;