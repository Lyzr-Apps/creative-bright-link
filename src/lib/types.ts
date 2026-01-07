export interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  isEscalation?: boolean;
}

export interface Conversation {
  id: string;
  messages: Message[];
  createdAt: Date;
  lastMessageAt: Date;
  status: 'active' | 'resolved' | 'escalated';
  preview: string;
  unreadCount?: number;
}

export interface AnalyticsData {
  totalQueries: number;
  commonTopics: string[];
  resolutionRate: number;
  avgResponseTime: number;
  totalConversations: number;
}

export interface ChatResponse {
  response: string;
  timestamp: Date;
  isEscalation: boolean;
  suggestedTopics?: string[];
}

export interface KnowledgeBaseInfo {
  url: string;
  lastSync: Date;
  status: 'synced' | 'syncing' | 'error';
}
