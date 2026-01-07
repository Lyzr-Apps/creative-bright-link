import { Message, Conversation, AnalyticsData } from './types';

const AGENT_ID = '695df77532e7bb62a51c7ecc';
const LYZR_API_BASE = 'https://api.lyzr.ai/v1';

// Local storage keys
const CONVERSATIONS_KEY = 'chat_conversations';
const CURRENT_CONVERSATION_KEY = 'current_conversation_id';

/**
 * Send a message to the Lyzr agent
 */
export async function sendMessageToAgent(message: string): Promise<string> {
  try {
    const response = await fetch(`${LYZR_API_BASE}/agents/${AGENT_ID}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`Agent API error: ${response.statusText}`);
    }

    const data = await response.json();

    // Handle different response formats from Lyzr API
    if (data.data && typeof data.data === 'object') {
      if (data.data.message) return data.data.message;
      if (data.data.response) return data.data.response;
      if (data.data.content) return data.data.content;
      if (typeof data.data === 'string') return data.data;
    }

    if (data.message) return data.message;
    if (data.response) return data.response;
    if (data.content) return data.content;

    return 'I received your message but encountered a formatting issue. Could you please rephrase?';
  } catch (error) {
    console.error('Error calling agent API:', error);
    return 'I apologize, but I encountered an error processing your request. Please try again.';
  }
}

/**
 * Save conversation to localStorage
 */
export function saveConversation(conversation: Conversation): void {
  const conversations = getAllConversations();
  const existingIndex = conversations.findIndex(c => c.id === conversation.id);

  if (existingIndex >= 0) {
    conversations[existingIndex] = conversation;
  } else {
    conversations.push(conversation);
  }

  localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
}

/**
 * Get all conversations from localStorage
 */
export function getAllConversations(): Conversation[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(CONVERSATIONS_KEY);
    if (!data) return [];

    const conversations = JSON.parse(data);
    return conversations.map((c: any) => ({
      ...c,
      createdAt: new Date(c.createdAt),
      lastMessageAt: new Date(c.lastMessageAt),
      messages: c.messages.map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp),
      })),
    }));
  } catch (error) {
    console.error('Error loading conversations:', error);
    return [];
  }
}

/**
 * Get a single conversation by ID
 */
export function getConversation(id: string): Conversation | null {
  const conversations = getAllConversations();
  return conversations.find(c => c.id === id) || null;
}

/**
 * Create a new conversation
 */
export function createConversation(): Conversation {
  const id = `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const now = new Date();

  const conversation: Conversation = {
    id,
    messages: [],
    createdAt: now,
    lastMessageAt: now,
    status: 'active',
    preview: 'New conversation started...',
    unreadCount: 0,
  };

  saveConversation(conversation);
  return conversation;
}

/**
 * Add message to conversation
 */
export function addMessageToConversation(conversationId: string, message: Message): void {
  const conversation = getConversation(conversationId);
  if (!conversation) return;

  conversation.messages.push(message);
  conversation.lastMessageAt = new Date();
  conversation.preview = message.content.substring(0, 50) + (message.content.length > 50 ? '...' : '');

  saveConversation(conversation);
}

/**
 * Update conversation status
 */
export function updateConversationStatus(
  conversationId: string,
  status: 'active' | 'resolved' | 'escalated'
): void {
  const conversation = getConversation(conversationId);
  if (!conversation) return;

  conversation.status = status;
  saveConversation(conversation);
}

/**
 * Generate analytics from all conversations
 */
export function generateAnalytics(): AnalyticsData {
  const conversations = getAllConversations();

  if (conversations.length === 0) {
    return {
      totalQueries: 0,
      commonTopics: [],
      resolutionRate: 0,
      avgResponseTime: 0,
      totalConversations: 0,
    };
  }

  // Count total queries (user messages)
  const totalQueries = conversations.reduce(
    (sum, conv) => sum + conv.messages.filter(m => m.role === 'user').length,
    0
  );

  // Extract common topics from user messages
  const topics: { [key: string]: number } = {};
  conversations.forEach(conv => {
    conv.messages
      .filter(m => m.role === 'user')
      .forEach(m => {
        const words = m.content.toLowerCase().split(/\s+/).slice(0, 3).join(' ');
        topics[words] = (topics[words] || 0) + 1;
      });
  });

  const commonTopics = Object.entries(topics)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic]) => topic);

  // Calculate resolution rate
  const resolvedCount = conversations.filter(c => c.status === 'resolved').length;
  const resolutionRate = conversations.length > 0
    ? Math.round((resolvedCount / conversations.length) * 100)
    : 0;

  // Calculate average response time (in seconds)
  let totalResponseTime = 0;
  let responseCount = 0;

  conversations.forEach(conv => {
    for (let i = 0; i < conv.messages.length - 1; i++) {
      if (conv.messages[i].role === 'user' && conv.messages[i + 1].role === 'agent') {
        const timeDiff = conv.messages[i + 1].timestamp.getTime() - conv.messages[i].timestamp.getTime();
        totalResponseTime += timeDiff / 1000; // Convert to seconds
        responseCount++;
      }
    }
  });

  const avgResponseTime = responseCount > 0 ? Math.round(totalResponseTime / responseCount) : 0;

  return {
    totalQueries,
    commonTopics,
    resolutionRate,
    avgResponseTime,
    totalConversations: conversations.length,
  };
}

/**
 * Clear all conversations (for testing)
 */
export function clearAllConversations(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CONVERSATIONS_KEY);
  }
}

/**
 * Initialize with sample data
 */
export function initializeSampleData(): void {
  const conversations = getAllConversations();

  if (conversations.length > 0) return; // Already has data

  const sampleConversations: Conversation[] = [
    {
      id: 'conv-001',
      messages: [
        {
          id: 'msg-1',
          role: 'user',
          content: 'How do I reset my password?',
          timestamp: new Date(Date.now() - 3600000),
        },
        {
          id: 'msg-2',
          role: 'agent',
          content: 'To reset your password, go to the login page and click "Forgot Password". Enter your email address and follow the instructions sent to your inbox. You\'ll be able to set a new password within 24 hours.',
          timestamp: new Date(Date.now() - 3500000),
        },
        {
          id: 'msg-3',
          role: 'user',
          content: 'Got it, thanks!',
          timestamp: new Date(Date.now() - 3400000),
        },
      ],
      createdAt: new Date(Date.now() - 3600000),
      lastMessageAt: new Date(Date.now() - 3400000),
      status: 'resolved',
      preview: 'How do I reset my password?',
      unreadCount: 0,
    },
    {
      id: 'conv-002',
      messages: [
        {
          id: 'msg-4',
          role: 'user',
          content: 'How do I update my profile picture?',
          timestamp: new Date(Date.now() - 1800000),
        },
        {
          id: 'msg-5',
          role: 'agent',
          content: 'You can update your profile picture by going to Account Settings > Profile. Click on your current profile picture to upload a new one. Supported formats are JPG, PNG, and GIF, with a maximum size of 5MB.',
          timestamp: new Date(Date.now() - 1700000),
        },
      ],
      createdAt: new Date(Date.now() - 1800000),
      lastMessageAt: new Date(Date.now() - 1700000),
      status: 'active',
      preview: 'How do I update my profile picture?',
      unreadCount: 1,
    },
    {
      id: 'conv-003',
      messages: [
        {
          id: 'msg-6',
          role: 'user',
          content: 'What are the subscription plans available?',
          timestamp: new Date(Date.now() - 7200000),
        },
        {
          id: 'msg-7',
          role: 'agent',
          content: 'We offer three subscription plans:\n\n1. **Free** - Basic features, limited to 5 projects\n2. **Pro** - Advanced features, unlimited projects, $9.99/month\n3. **Enterprise** - Custom solutions, dedicated support, contact sales\n\nAll plans include a 14-day free trial.',
          timestamp: new Date(Date.now() - 7100000),
        },
        {
          id: 'msg-8',
          role: 'user',
          content: 'Can I downgrade anytime?',
          timestamp: new Date(Date.now() - 7000000),
        },
        {
          id: 'msg-9',
          role: 'agent',
          content: 'Yes, you can downgrade or upgrade your plan anytime from your Account Settings. Changes take effect at the next billing cycle.',
          timestamp: new Date(Date.now() - 6900000),
        },
      ],
      createdAt: new Date(Date.now() - 7200000),
      lastMessageAt: new Date(Date.now() - 6900000),
      status: 'resolved',
      preview: 'What are the subscription plans available?',
      unreadCount: 0,
    },
  ];

  sampleConversations.forEach(conv => saveConversation(conv));
}
