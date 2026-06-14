'use client'

import { useState } from 'react'

export default function CommunicationsPage() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      from: 'Alex Chen',
      content: 'Ready to start on the backend implementation',
      timestamp: '10:30 AM',
      read: false,
    },
    {
      id: '2',
      from: 'Sarah Williams',
      content: 'Dashboard redesign is complete and ready for review',
      timestamp: '9:15 AM',
      read: true,
    },
  ])

  const [messageText, setMessageText] = useState('')

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageText.trim()) return

    setMessages([
      {
        id: Date.now().toString(),
        from: 'You',
        content: messageText,
        timestamp: new Date().toLocaleTimeString(),
        read: true,
      },
      ...messages,
    ])
    setMessageText('')
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Communications</h1>
          <p className="text-gray-600 mt-2">Inter-minion messaging center</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow">
          {/* Message List */}
          <div className="border-b p-6 max-h-96 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 rounded-lg ${msg.read ? 'bg-gray-50' : 'bg-blue-50'}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-primary">{msg.from}</p>
                      <p className="text-gray-600 mt-1">{msg.content}</p>
                    </div>
                    <span className="text-sm text-gray-500">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSendMessage} className="p-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Send a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
