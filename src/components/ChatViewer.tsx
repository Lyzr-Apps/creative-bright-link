'use client'

import { useRef, useEffect } from 'react'
import { Conversation } from '@/lib/types'
import ChatBubble from './ChatBubble'
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { updateConversationStatus } from '@/lib/api'

interface ChatViewerProps {
  conversation: Conversation | null
  onStatusChange?: () => void
}

export default function ChatViewer({ conversation, onStatusChange }: ChatViewerProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation?.messages])

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p className="text-sm">Select a conversation to view</p>
      </div>
    )
  }

  const handleResolve = () => {
    updateConversationStatus(conversation.id, 'resolved')
    onStatusChange?.()
  }

  const handleEscalate = () => {
    updateConversationStatus(conversation.id, 'escalated')
    onStatusChange?.()
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-800">Conversation</h3>
          <span className={`text-xs font-medium px-2 py-1 rounded ${
            conversation.status === 'resolved'
              ? 'bg-green-100 text-green-700'
              : conversation.status === 'escalated'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-blue-100 text-blue-700'
          }`}>
            {conversation.status.charAt(0).toUpperCase() + conversation.status.slice(1)}
          </span>
        </div>
        <p className="text-xs text-gray-600">
          Started {new Date(conversation.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {conversation.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p className="text-sm">No messages in this conversation</p>
          </div>
        ) : (
          <>
            {conversation.messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Actions */}
      {conversation.status === 'active' && (
        <div className="border-t border-gray-200 bg-white p-4 space-y-2">
          <button
            onClick={handleResolve}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 border border-green-200 rounded hover:bg-green-50 transition-colors"
          >
            <FiCheckCircle className="w-4 h-4" />
            Mark as Resolved
          </button>
          <button
            onClick={handleEscalate}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-orange-600 border border-orange-200 rounded hover:bg-orange-50 transition-colors"
          >
            <FiAlertCircle className="w-4 h-4" />
            Escalate to Human
          </button>
        </div>
      )}
    </div>
  )
}
