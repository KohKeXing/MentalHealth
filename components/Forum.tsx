import React, { useState } from 'react';
import { ForumPost } from '../types';
import { MessageSquare, Heart, Share2, Plus, Flag, User } from 'lucide-react';

const MOCK_POSTS: ForumPost[] = [
  {
    id: '1',
    author: 'Anonymous',
    isAnonymous: true,
    title: 'Struggling with work anxiety lately',
    content: 'Has anyone else felt overwhelming imposter syndrome when starting a new job? I feel like I am going to be "found out" any minute.',
    tags: ['Anxiety', 'Work', 'Imposter Syndrome'],
    likes: 24,
    replies: 8,
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    author: 'Sarah M.',
    isAnonymous: false,
    title: 'Small wins this week!',
    content: 'I managed to go for a walk every single day this week. It is not much, but it really helped clear my head. Just wanted to share some positivity.',
    tags: ['Positivity', 'Depression', 'Exercise'],
    likes: 156,
    replies: 32,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    author: 'Anonymous',
    isAnonymous: true,
    title: 'Tips for better sleep?',
    content: 'Insomnia is hitting hard again. I have tried tea and no screens. What works for you guys?',
    tags: ['Sleep', 'Insomnia', 'Health'],
    likes: 12,
    replies: 15,
    timestamp: '1 day ago'
  }
];

const Forum: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'My Posts'>('All');
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Community Forum</h2>
          <p className="text-slate-500">A safe space to share and support each other.</p>
        </div>
        <button 
          onClick={() => setShowNewPostModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full font-medium shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Post
        </button>
      </div>

      {/* Tags Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All Topics', 'Anxiety', 'Depression', 'Work', 'Relationships', 'Sleep', 'Positivity'].map((tag, i) => (
          <button 
            key={tag}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {MOCK_POSTS.map(post => (
          <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${post.isAnonymous ? 'bg-slate-200' : 'bg-indigo-100 text-indigo-600'}`}>
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{post.isAnonymous ? 'Anonymous Member' : post.author}</h4>
                  <p className="text-xs text-slate-400">{post.timestamp}</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-red-500">
                <Flag className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-2">{post.title}</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">{post.content}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs font-medium px-2 py-1 bg-slate-50 text-slate-500 rounded-md">#{tag}</span>
              ))}
            </div>

            <div className="flex items-center gap-6 border-t border-slate-100 pt-4">
              <button className="flex items-center gap-2 text-slate-500 hover:text-pink-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-500 transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm font-medium">{post.replies} Replies</span>
              </button>
              <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="text-sm font-medium">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mock Modal (Visual Only) */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-fade-in-up">
            <h3 className="text-xl font-bold mb-4">Create New Post</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Title" className="w-full p-3 border rounded-xl" />
              <textarea placeholder="Share your thoughts..." className="w-full p-3 border rounded-xl h-32"></textarea>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" defaultChecked />
                <span className="text-sm text-slate-600">Post Anonymously</span>
              </label>
              <div className="flex gap-3 justify-end pt-2">
                <button onClick={() => setShowNewPostModal(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                <button onClick={() => setShowNewPostModal(false)} className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">Post</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Forum;