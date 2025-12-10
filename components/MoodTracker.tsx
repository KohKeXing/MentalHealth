import React, { useState } from 'react';
import { MoodEntry } from '../types';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { Frown, Meh, Smile, AlertCircle, Save } from 'lucide-react';

interface MoodTrackerProps {
  entries: MoodEntry[];
  addEntry: (entry: MoodEntry) => void;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ entries, addEntry }) => {
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const availableTags = ['Work', 'Family', 'Sleep', 'Exercise', 'Social', 'Health'];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    if (!selectedScore) return;
    
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      score: selectedScore,
      note,
      tags: selectedTags
    };

    addEntry(newEntry);
    
    // Reset form
    setSelectedScore(null);
    setNote('');
    setSelectedTags([]);
  };

  const getMoodIcon = (score: number) => {
    if (score <= 2) return <Frown className="w-8 h-8" />;
    if (score === 3) return <Meh className="w-8 h-8" />;
    return <Smile className="w-8 h-8" />;
  };

  const getMoodColor = (score: number) => {
    if (score <= 2) return 'bg-red-100 text-red-600 border-red-200';
    if (score === 3) return 'bg-yellow-100 text-yellow-600 border-yellow-200';
    return 'bg-green-100 text-green-600 border-green-200';
  };

  // Process data for chart
  const chartData = entries.map(entry => ({
    date: new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    score: entry.score
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      
      {/* Input Section */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-6">How are you feeling today?</h2>
          
          <div className="flex justify-between items-center mb-8 gap-2">
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                onClick={() => setSelectedScore(score)}
                className={`
                  flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all
                  ${selectedScore === score 
                    ? 'border-teal-500 bg-teal-50 scale-105 shadow-md' 
                    : 'border-slate-100 hover:border-teal-200 hover:bg-slate-50'
                  }
                `}
              >
                <div className={`${selectedScore === score ? 'text-teal-600' : 'text-slate-400'}`}>
                  {getMoodIcon(score)}
                </div>
                <span className="font-bold text-slate-600">{score}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">What affected your mood?</label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`
                      px-3 py-1.5 rounded-full text-sm font-medium transition-colors border
                      ${selectedTags.includes(tag)
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                      }
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none h-24"
                placeholder="Add a brief note about your day..."
              />
            </div>

            <button
              onClick={handleSave}
              disabled={!selectedScore}
              className={`
                w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                ${selectedScore 
                  ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-200' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }
              `}
            >
              <Save className="w-5 h-5" />
              Save Entry
            </button>
          </div>
        </div>

        {/* Recent History List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4">Recent Entries</h3>
          <div className="space-y-4">
            {entries.slice(-3).reverse().map(entry => (
              <div key={entry.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className={`p-2 rounded-lg border ${getMoodColor(entry.score)}`}>
                  {getMoodIcon(entry.score)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">Score: {entry.score}/5</span>
                    <span className="text-xs text-slate-400">
                      {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })}
                    </span>
                  </div>
                  {entry.note && <p className="text-sm text-slate-600 mt-1">{entry.note}</p>}
                  <div className="flex gap-1 mt-2">
                    {entry.tags.map(tag => (
                      <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-96">
          <h3 className="font-bold text-slate-800 mb-6">Mood Analysis</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" tick={{fontSize: 12}} />
              <YAxis domain={[0, 6]} stroke="#94a3b8" tick={{fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#0d9488" 
                strokeWidth={3} 
                dot={{ stroke: '#0d9488', strokeWidth: 2, r: 4, fill: 'white' }} 
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insight Mockup */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-2 rounded-lg">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Weekly Insight</h4>
              <p className="text-indigo-50 text-sm leading-relaxed">
                Your mood seems to dip slightly mid-week. Consider scheduling a short breathing exercise on Wednesdays.
                You've logged "Sleep" as a factor 3 times this week - focusing on sleep hygiene might improve your overall scores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;