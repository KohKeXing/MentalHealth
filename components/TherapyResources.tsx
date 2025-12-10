import React from 'react';
import { TherapyResource } from '../types';
import { PlayCircle, Clock, Wind, Moon, Sun, BrainCircuit } from 'lucide-react';

const RESOURCES: TherapyResource[] = [
  {
    id: '1',
    title: 'Box Breathing',
    description: 'A simple technique to regain control of your breath and reduce immediate stress.',
    duration: '5 min',
    category: 'Breathing',
    imageUrl: 'https://picsum.photos/400/200?random=1'
  },
  {
    id: '2',
    title: 'Morning Mindfulness',
    description: 'Start your day with intention and gratitude.',
    duration: '10 min',
    category: 'Meditation',
    imageUrl: 'https://picsum.photos/400/200?random=2'
  },
  {
    id: '3',
    title: 'Sleep Soundscape',
    description: 'Drift off to the sounds of a gentle rainstorm.',
    duration: '30 min',
    category: 'Sleep',
    imageUrl: 'https://picsum.photos/400/200?random=3'
  },
  {
    id: '4',
    title: 'Anxiety SOS',
    description: 'Grounding exercise (5-4-3-2-1) for panic attacks.',
    duration: '3 min',
    category: 'Anxiety',
    imageUrl: 'https://picsum.photos/400/200?random=4'
  },
  {
    id: '5',
    title: 'Cognitive Reframing',
    description: 'Learn how to challenge negative thought patterns.',
    duration: '15 min',
    category: 'Meditation',
    imageUrl: 'https://picsum.photos/400/200?random=5'
  }
];

const TherapyResources: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Wellness Resources</h2>
        <p className="text-slate-500">Guided exercises and tools to support your mental health.</p>
      </div>

      {/* Featured Card */}
      <div className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer h-64">
        <img src="https://picsum.photos/800/400?random=10" alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
          <span className="bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-md w-fit mb-2">FEATURED</span>
          <h3 className="text-3xl font-bold text-white mb-2">Understanding CBT</h3>
          <p className="text-slate-200 mb-4 max-w-xl">An introduction to Cognitive Behavioral Therapy and how it can help manage daily stressors.</p>
          <button className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-full font-bold w-fit hover:bg-slate-100 transition-colors">
            <PlayCircle className="w-5 h-5" /> Start Session
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Wind, label: 'Breathing', color: 'bg-blue-100 text-blue-600' },
          { icon: Moon, label: 'Sleep', color: 'bg-indigo-100 text-indigo-600' },
          { icon: Sun, label: 'Meditation', color: 'bg-orange-100 text-orange-600' },
          { icon: BrainCircuit, label: 'Anxiety', color: 'bg-teal-100 text-teal-600' },
        ].map((cat) => (
          <div key={cat.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 cursor-pointer hover:shadow-md transition-all">
            <div className={`p-2 rounded-lg ${cat.color}`}>
              <cat.icon className="w-6 h-6" />
            </div>
            <span className="font-bold text-slate-700">{cat.label}</span>
          </div>
        ))}
      </div>

      {/* Resource Grid */}
      <h3 className="text-xl font-bold text-slate-800 mt-8">Library</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RESOURCES.map(resource => (
          <div key={resource.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
            <div className="h-40 overflow-hidden relative">
              <img src={resource.imageUrl} alt={resource.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                <Clock className="w-3 h-3" /> {resource.duration}
              </div>
            </div>
            <div className="p-5">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wide">{resource.category}</span>
              <h4 className="text-lg font-bold text-slate-800 mt-1 mb-2 group-hover:text-teal-600 transition-colors">{resource.title}</h4>
              <p className="text-sm text-slate-500 line-clamp-2">{resource.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TherapyResources;