'use client'

import { FiBarChart3, FiTrendingUp, FiClock, FiMessageSquare } from 'react-icons/fi'
import { AnalyticsData } from '@/lib/types'

interface AnalyticsPanelProps {
  data: AnalyticsData
}

export default function AnalyticsPanel({ data }: AnalyticsPanelProps) {
  const stats = [
    {
      icon: FiMessageSquare,
      label: 'Total Conversations',
      value: data.totalConversations,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: FiBarChart3,
      label: 'Total Queries',
      value: data.totalQueries,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: FiTrendingUp,
      label: 'Resolution Rate',
      value: `${data.resolutionRate}%`,
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: FiClock,
      label: 'Avg Response Time',
      value: `${data.avgResponseTime}s`,
      color: 'bg-orange-50 text-orange-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`p-4 rounded-lg border border-gray-200 ${stat.color.split(' ')[0]}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color.split(' ')[1]}`}>
                    {stat.value}
                  </p>
                </div>
                <Icon className={`w-6 h-6 ${stat.color.split(' ')[1]}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Common Topics */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Common Topics</h3>
        {data.commonTopics.length > 0 ? (
          <div className="space-y-2">
            {data.commonTopics.map((topic, index) => (
              <div key={index} className="flex items-center justify-between py-2 px-2 bg-gray-50 rounded">
                <p className="text-sm text-gray-700">{index + 1}. {topic}</p>
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  Popular
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">No conversation data yet</p>
        )}
      </div>
    </div>
  )
}
