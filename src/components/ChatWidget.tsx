'use client'

import { useState, useEffect, useRef } from 'react'
import { FiMessageCircle, FiX, FiChevronDown } from 'react-icons/fi'
import ChatBubble from './ChatBubble'
import ChatInput from './ChatInput'
import QuickActions from './QuickActions'
import TypingIndicator from './TypingIndicator'
import { Message, Conversation } from '@/lib/types'
import {
  createConversation,
  getConversation,
  addMessageToConversation,
  sendMessageToAgent,
} from '@/lib/api'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize conversation on first load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedConvId = sessionStorage.getItem('chat_widget_conv_id')
      let convId = storedConvId

      if (!convId) {
        const newConv = createConversation()
        convId = newConv.id
        sessionStorage.setItem('chat_widget_conv_id', convId)
        setConversation(newConv)
      } else {
        const existing = getConversation(convId)
        if (existing) {
          setConversation(existing)
        } else {
          const newConv = createConversation()
          sessionStorage.setItem('chat_widget_conv_id', newConv.id)
          setConversation(newConv)
        }
      }
    }
  }, [])

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation?.messages])

  const handleSendMessage = async (text: string) => {
    if (!conversation || !text.trim()) return

    setIsLoading(true)

    // Add user message
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    }

    addMessageToConversation(conversation.id, userMessage)
    const updatedConv = getConversation(conversation.id)
    if (updatedConv) setConversation(updatedConv)

    try {
      // Get agent response
      const agentResponse = await sendMessageToAgent(text)

      const agentMessage: Message = {
        id: `msg-${Date.now()}`,
        role: 'agent',
        content: agentResponse,
        timestamp: new Date(),
      }

      addMessageToConversation(conversation.id, agentMessage)
      const finalConv = getConversation(conversation.id)
      if (finalConv) setConversation(finalConv)
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEscalate = () => {
    if (!conversation) return

    const escalationMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'agent',
      content: 'I\'ve escalated your request to our support team. A human agent will get back to you shortly. You can reach us at support@company.com',
      timestamp: new Date(),
      isEscalation: true,
    }

    addMessageToConversation(conversation.id, escalationMessage)
    const updatedConv = getConversation(conversation.id)
    if (updatedConv) setConversation(updatedConv)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 z-40 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? (
          <FiX className="w-6 h-6" />
        ) : (
          <FiMessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-white rounded-lg shadow-xl flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-blue-500 text-white px-4 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Support Chat</h3>
              <p className="text-xs text-blue-100">We typically respond within minutes</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-blue-600 rounded transition-colors"
            >
              <FiChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {conversation && conversation.messages.length === 0 ? (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-gray-700 font-medium mb-4">
                    Hi there! How can we help?
                  </p>
                </div>
                <QuickActions onActionClick={handleSendMessage} />
              </div>
            ) : (
              <>
                {conversation?.messages.map((msg) => (
                  <ChatBubble key={msg.id} message={msg} />
                ))}
                {isLoading && <TypingIndicator />}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Escalation Button */}
          {conversation && conversation.messages.length > 0 && (
            <div className="px-4 py-2 border-t border-gray-200 bg-white">
              <button
                onClick={handleEscalate}
                className="w-full text-sm text-blue-600 hover:text-blue-700 py-2 transition-colors"
              >
                Talk to a Human
              </button>
            </div>
          )}

          {/* Input Area */}
          <ChatInput onSend={handleSendMessage} disabled={isLoading} />
        </div>
      )}
    </>
  )
}
