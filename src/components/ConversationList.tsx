'use client'

import { Conversation } from '@/lib/types'
import { format } from 'date-fns'
import { FiCheckCircle, FiAlertCircle, FiMessageSquare } from 'react-icons/fi'

interface ConversationListProps {
  conversations: Conversation[]
  selectedId?: string
  onSelect: (id: string) => void
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'resolved':
      return <FiCheckCircle className="w-4 h-4 text-green-600" />
    case 'escalated':
      return <FiAlertCircle className="w-4 h-4 text-orange-600" />
    default:
      return <FiMessageSquare className="w-4 h-4 text-blue-600" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'resolved':
      return 'bg-green-50 border-green-200'
    case 'escalated':
      return 'bg-orange-50 border-orange-200'
    default:
      return 'bg-blue-50 border-blue-200'
  }
}

export default function ConversationList({
  conversations,
  selectedId,
  onSelect,
}: ConversationListProps) {
  const sorted = [...conversations].sort(
    (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  )

  if (sorted.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p className="text-sm">No conversations yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-2 overflow-y-auto h-full">
      {sorted.map((conv) => (
        <button
          key={conv.id}
          onClick={() => onSelect(conv.id)}
          className={`w-full text-left p-3 rounded-lg border transition-all ${
            selectedId === conv.id
              ? 'bg-blue-500 text-white border-blue-600'
              : `bg-white border-gray-200 hover:border-gray-300 ${getStatusColor(conv.status)}`
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {selectedId !== conv.id && getStatusIcon(conv.status)}
                <p className={`text-sm font-medium truncate ${
                  selectedId === conv.id ? 'text-white' : 'text-gray-800'
                }`}>
                  {conv.preview || 'New conversation'}
                </p>
              </div>
              <p className={`text-xs truncate ${
                selectedId === conv.id ? 'text-blue-100' : 'text-gray-600'
              }`}>
                {format(new Date(conv.lastMessageAt), 'MMM d, HH:mm')}
              </p>
            </div>
            {conv.unreadCount && conv.unreadCount > 0 && selectedId !== conv.id && (
              <span className="flex-shrink-0 inline-flex items-center justify-center px-2 py-1 text-xs font-semibold leading-none text-white transform translate-x-1 -translate-y-1 bg-blue-600 rounded-full">
                {conv.unreadCount}
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
