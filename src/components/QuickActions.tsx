'use client'

interface QuickActionsProps {
  onActionClick: (text: string) => void
}

const QUICK_QUESTIONS = [
  'How do I reset my password?',
  'How do I update my profile?',
  'What are your subscription plans?',
  'How do I contact support?',
]

export default function QuickActions({ onActionClick }: QuickActionsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500 px-1">Suggested questions:</p>
      <div className="grid grid-cols-1 gap-2">
        {QUICK_QUESTIONS.map((question, index) => (
          <button
            key={index}
            onClick={() => onActionClick(question)}
            className="text-left text-sm px-3 py-2 rounded border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  )
}
