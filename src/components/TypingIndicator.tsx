'use client'

import { FiGlobe } from 'react-icons/fi'

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-200">
        <FiGlobe className="w-5 h-5 text-gray-600" />
      </div>

      <div className="flex items-center gap-1 px-4 py-3 rounded-lg bg-gray-100 rounded-bl-none">
        <span className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  )
}
