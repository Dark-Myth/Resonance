export interface User {
  uid: string;
  email: string;
  core_values: string[];
  emergent_tags: string[];
  createdAt: Date;
}

export interface MediaCard {
  type: 'drawing' | 'image' | 'audio';
  url: string;
  thumbnail?: string;
  label: string;
}

export interface JournalEntry {
  id: string;
  uid: string;
  timestamp: Date;
  content_text: string;
  resonance_score: number;
  resonance_reasoning: string;
  media_cards: MediaCard[];
}

export interface AIJudgeResponse {
  score: number;
  reasoning: string;
  new_tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
}
