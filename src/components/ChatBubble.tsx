'use client'

import { format } from 'date-fns'
import { FiUser, FiGlobe } from 'react-icons/fi'
import { Message } from '@/lib/types'

interface ChatBubbleProps {
  message: Message
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user'
  const formattedTime = format(new Date(message.timestamp), 'HH:mm')

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-100' : 'bg-gray-200'
      }`}>
        {isUser ? (
          <FiUser className="w-5 h-5 text-blue-600" />
        ) : (
          <FiGlobe className="w-5 h-5 text-gray-600" />
        )}
      </div>

      {/* Message bubble */}
      <div className={`max-w-xs lg:max-w-md ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-blue-500 text-white rounded-br-none'
            : 'bg-gray-100 text-gray-800 rounded-bl-none'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <p className={`text-xs mt-1 ${isUser ? 'text-right' : 'text-left'} text-gray-500`}>
          {formattedTime}
        </p>
      </div>
    </div>
  )
}
