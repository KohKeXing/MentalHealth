export enum View {
  DASHBOARD = 'DASHBOARD',
  MOOD_TRACKER = 'MOOD_TRACKER',
  AI_CHAT = 'AI_CHAT',
  FORUM = 'FORUM',
  RESOURCES = 'RESOURCES'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  score: number; // 1-5
  note: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface ForumPost {
  id: string;
  author: string;
  isAnonymous: boolean;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  replies: number;
  timestamp: string;
}

export interface TherapyResource {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: 'Meditation' | 'Breathing' | 'Sleep' | 'Anxiety';
  imageUrl: string;
}