'use client'

import { FiLink, FiClock, FiRefreshCw } from 'react-icons/fi'
import { KnowledgeBaseInfo } from '@/lib/types'

interface KnowledgeBaseStatusProps {
  data: KnowledgeBaseInfo
  onSync?: () => void
}

export default function KnowledgeBaseStatus({ data, onSync }: KnowledgeBaseStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'synced':
        return 'text-green-600'
      case 'syncing':
        return 'text-yellow-600'
      case 'error':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'synced':
        return 'bg-green-50'
      case 'syncing':
        return 'bg-yellow-50'
      case 'error':
        return 'bg-red-50'
      default:
        return 'bg-gray-50'
    }
  }

  return (
    <div className={`p-4 rounded-lg border border-gray-200 ${getStatusBg(data.status)}`}>
      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <FiLink className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">Connected Website</p>
            <p className="text-xs text-blue-600 break-all hover:underline cursor-pointer mt-1">
              {data.url}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <FiClock className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">Last Synced</p>
            <p className="text-xs text-gray-600 mt-1">
              {data.lastSync.toLocaleDateString()} at {data.lastSync.toLocaleTimeString()}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              data.status === 'synced'
                ? 'bg-green-500'
                : data.status === 'syncing'
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`} />
            <p className={`text-sm font-medium capitalize ${getStatusColor(data.status)}`}>
              {data.status === 'synced' ? 'Synced' : data.status === 'syncing' ? 'Syncing...' : 'Error'}
            </p>
          </div>
          <button
            onClick={onSync}
            disabled={data.status === 'syncing'}
            className="p-1.5 hover:bg-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiRefreshCw className={`w-4 h-4 ${data.status === 'syncing' ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
