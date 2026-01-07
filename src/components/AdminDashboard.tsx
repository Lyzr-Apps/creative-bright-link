'use client'

import { useState, useEffect } from 'react'
import { FiBarChart3, FiMessageSquare, FiHome } from 'react-icons/fi'
import ConversationList from './ConversationList'
import ChatViewer from './ChatViewer'
import AnalyticsPanel from './AnalyticsPanel'
import KnowledgeBaseStatus from './KnowledgeBaseStatus'
import { Conversation, AnalyticsData, KnowledgeBaseInfo } from '@/lib/types'
import { getAllConversations, generateAnalytics, initializeSampleData } from '@/lib/api'

type TabType = 'conversations' | 'analytics'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('conversations')
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversationId, setSelectedConversationId] = useState<string | undefined>()
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeBaseInfo>({
    url: 'https://docs.example.com',
    lastSync: new Date(Date.now() - 3600000),
    status: 'synced',
  })

  // Initialize data
  useEffect(() => {
    initializeSampleData()
    loadData()
  }, [])

  const loadData = () => {
    const convs = getAllConversations()
    setConversations(convs)
    setAnalytics(generateAnalytics())

    // Select first conversation if available
    if (convs.length > 0 && !selectedConversationId) {
      setSelectedConversationId(convs[0].id)
    }
  }

  const handleSync = () => {
    setKnowledgeBase(prev => ({
      ...prev,
      status: 'syncing',
    }))

    // Simulate sync
    setTimeout(() => {
      setKnowledgeBase(prev => ({
        ...prev,
        status: 'synced',
        lastSync: new Date(),
      }))
    }, 2000)
  }

  const selectedConversation = conversations.find(c => c.id === selectedConversationId) || null

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold">Support Admin</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('conversations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'conversations'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <FiMessageSquare className="w-5 h-5" />
            <span>Conversations</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'analytics'
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <FiBarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-800 rounded-lg p-3 text-xs">
            <p className="text-gray-400">Total Conversations</p>
            <p className="text-2xl font-bold text-white mt-1">{conversations.length}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'conversations' ? (
          <div className="flex-1 flex gap-4 p-6 overflow-hidden">
            {/* Conversation List */}
            <div className="w-80 bg-white rounded-lg border border-gray-200 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">Conversations</h2>
                <p className="text-xs text-gray-600 mt-1">{conversations.length} total</p>
              </div>
              <div className="flex-1 overflow-hidden">
                <ConversationList
                  conversations={conversations}
                  selectedId={selectedConversationId}
                  onSelect={setSelectedConversationId}
                />
              </div>
            </div>

            {/* Chat Viewer */}
            <div className="flex-1 bg-white rounded-lg border border-gray-200 overflow-hidden">
              <ChatViewer
                conversation={selectedConversation}
                onStatusChange={loadData}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Analytics Dashboard</h2>
                <p className="text-gray-600">Overview of your support operations</p>
              </div>

              {/* Stats and Charts */}
              <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                {analytics ? (
                  <AnalyticsPanel data={analytics} />
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Loading analytics...</p>
                  </div>
                )}
              </div>

              {/* Knowledge Base Status */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Knowledge Base</h3>
                <KnowledgeBaseStatus data={knowledgeBase} onSync={handleSync} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
