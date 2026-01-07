import { NextRequest, NextResponse } from 'next/server'

const AGENT_ID = '695df77532e7bb62a51c7ecc'
const LYZR_API_BASE = 'https://api.lyzr.ai/v1'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Call Lyzr agent API
    const agentResponse = await fetch(`${LYZR_API_BASE}/agents/${AGENT_ID}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: message,
      }),
    })

    if (!agentResponse.ok) {
      console.error('Agent API error:', agentResponse.statusText)
      return NextResponse.json(
        { response: 'I encountered an error processing your request. Please try again.' },
        { status: 200 }
      )
    }

    const data = await agentResponse.json()

    // Extract response from various possible formats
    let responseText = ''

    if (data.data && typeof data.data === 'object') {
      if (data.data.message) responseText = data.data.message
      else if (data.data.response) responseText = data.data.response
      else if (data.data.content) responseText = data.data.content
      else if (typeof data.data === 'string') responseText = data.data
    }

    if (!responseText) {
      if (data.message) responseText = data.message
      else if (data.response) responseText = data.response
      else if (data.content) responseText = data.content
    }

    if (!responseText) {
      responseText = 'I received your message but encountered a formatting issue. Could you please rephrase?'
    }

    return NextResponse.json({
      response: responseText,
      timestamp: new Date().toISOString(),
      isEscalation: false,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { response: 'An error occurred. Please try again later.' },
      { status: 500 }
    )
  }
}
