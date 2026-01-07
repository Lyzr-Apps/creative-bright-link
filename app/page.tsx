/**
 * MAIN PAGE - Build your UI here!
 *
 * FILE STRUCTURE (DO NOT CHANGE):
 * - app/page.tsx       ← YOU ARE HERE - main page
 * - app/layout.tsx     ← root layout (pre-configured)
 * - app/error.tsx      ← error boundary (pre-configured)
 * - app/not-found.tsx  ← 404 page (pre-configured)
 * - app/loading.tsx    ← loading state (pre-configured)
 * - app/api/           ← API routes
 * - src/components/ui/ ← shadcn/ui components
 * - src/lib/utils.ts   ← cn() helper
 *
 * ⚠️ NEVER create src/app/ - files go in app/ directly!
 * ⚠️ NEVER create error.tsx, not-found.tsx - use the ones here!
 * ⚠️ NEVER import from 'next/document' - App Router doesn't use it!
 */

'use client'

import ChatWidget from '@/components/ChatWidget'
import { FiArrowRight } from 'react-icons/fi'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Support</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
              Admin
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Customer Support, Made Simple
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our intelligent support system powered by AI provides instant answers to your customers' questions, 24/7.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
              Start Free Trial
              <FiArrowRight className="w-4 h-4" />
            </button>
            <a href="#demo" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              View Demo
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              ✨
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Responses</h3>
            <p className="text-gray-600 text-sm">Intelligent answers powered by advanced AI that understands your customers' needs.</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              ⚡
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Instant Setup</h3>
            <p className="text-gray-600 text-sm">Deploy in minutes. No coding required. Just add our chat widget to your site.</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              📊
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Full Analytics</h3>
            <p className="text-gray-600 text-sm">Track conversations, resolution rates, and common questions in real-time.</p>
          </div>
        </div>

        {/* Demo Section */}
        <div id="demo" className="mt-20 bg-gray-50 rounded-xl p-12 border border-gray-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Try Our Chat Widget</h2>
            <p className="text-gray-600">Click the chat button in the bottom-right corner to start a conversation</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center h-48 flex items-center justify-center">
              <p className="text-gray-500">Chat widget will appear in the bottom-right corner →</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Ready to improve customer satisfaction?</h2>
          <p className="text-xl text-gray-600">Join thousands of businesses using our support platform</p>
          <button className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium inline-block">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  )
}
