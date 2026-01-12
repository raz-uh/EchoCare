import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

type Message = {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  flag?: 'warning' | 'alert'
}

export default function History() {
  const [messages, setMessages] = useState<Message[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('messages')
    if (saved) {
      setMessages(JSON.parse(saved).map((msg: any) => ({ ...msg, timestamp: new Date(msg.timestamp) })))
    }
  }, [])

  // Derive health metrics from messages
  const healthMetrics = {
    painLevels: messages.filter(m => m.content.toLowerCase().includes('pain')).map(m => {
      const match = m.content.match(/(\d+)\/10/)
      return match ? parseInt(match[1]) : null
    }).filter(Boolean),
    alerts: messages.filter(m => m.flag === 'alert').length,
    warnings: messages.filter(m => m.flag === 'warning').length
  }

  return (
    <div className="min-h-screen bg-cream p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-sage mb-4">Health History</h1>
        <Link to="/">
          <Button className="mb-4">Back to Home</Button>
        </Link>

        {/* Health Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Recent Pain Levels</h3>
            <p className="text-2xl font-bold text-coral">
              {healthMetrics.painLevels.length > 0 ? Math.max(...healthMetrics.painLevels) : 'N/A'}/10
            </p>
            <p className="text-gray-600">Last reported</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Alert Flags</h3>
            <p className="text-2xl font-bold text-red-500">{healthMetrics.alerts}</p>
            <p className="text-gray-600">Severe symptoms detected</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Warning Flags</h3>
            <p className="text-2xl font-bold text-yellow-500">{healthMetrics.warnings}</p>
            <p className="text-gray-600">Mild symptoms noted</p>
          </div>
        </div>

        {/* Conversation Log */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-sage mb-4">Conversation History</h2>
          {messages.length === 0 ? (
            <p className="text-gray-500">No conversations yet.</p>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-sage text-white' : 'bg-gray-100'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs opacity-75 mt-1">{msg.timestamp.toLocaleString()}</p>
                    {msg.flag && (
                      <span className={`inline-block mt-1 px-2 py-1 text-xs rounded ${msg.flag === 'alert' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'}`}>
                        {msg.flag}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}