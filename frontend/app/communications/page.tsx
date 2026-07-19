'use client'

import { useState, useEffect } from 'react'
import { useInbox, useOutbox, useSendMessage, useMinions } from '@/hooks/use-api'
import { useAuthStore } from '@/store/auth.store'
import { Message, Minion } from '@/types'

export default function CommunicationsPage() {
  const { companyId } = useAuthStore()
  const [selectedMinionId, setSelectedMinionId] = useState<string>('')
  const [view, setView] = useState<'inbox' | 'outbox'>('inbox')
  const [messageText, setMessageText] = useState('')
  const [recipientId, setRecipientId] = useState('')
  const [subject, setSubject] = useState('')

  // Fetch minions for the company
  const { data: minions, isLoading: minionsLoading, error: minionsError } = useMinions(companyId || '')

  // Fetch inbox/outbox for selected minion
  const { data: inbox, isLoading: inboxLoading, refetch: refetchInbox } = useInbox(selectedMinionId)
  const { data: outbox, isLoading: outboxLoading, refetch: refetchOutbox } = useOutbox(selectedMinionId)

  // Send message mutation
  const { mutate: sendMessage, isLoading: sending } = useSendMessage()

  // Auto-select first minion if available
  useEffect(() => {
    if (minions && minions.length > 0 && !selectedMinionId) {
      setSelectedMinionId(minions[0].id)
    }
  }, [minions, selectedMinionId])

  const messages = view === 'inbox' ? inbox : outbox
  const isLoading = view === 'inbox' ? inboxLoading : outboxLoading

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageText.trim() || !recipientId || !selectedMinionId) return

    try {
      await sendMessage({
        fromMinionId: selectedMinionId,
        toMinionId: recipientId,
        subject: subject || 'Message',
        body: messageText,
        priority: 'normal',
      })
      setMessageText('')
      setSubject('')
      setRecipientId('')
      // Refetch inbox/outbox
      if (view === 'outbox') refetchOutbox()
      else refetchInbox()
    } catch (error) {
      console.error('Failed to send message:', error)
    }
  }

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
  }

  if (!companyId) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please complete onboarding to access communications</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Communications</h1>
          <p className="text-gray-600 mt-2">Inter-minion messaging center</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Minion Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Minion</label>
          <select
            value={selectedMinionId}
            onChange={(e) => setSelectedMinionId(e.target.value)}
            disabled={minionsLoading}
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
          >
            {minionsLoading ? (
              <option value="">Loading minions...</option>
            ) : minionsError ? (
              <option value="">Error loading minions</option>
            ) : (
              minions?.map((minion: Minion) => (
                <option key={minion.id} value={minion.id}>
                  {minion.name} ({minion.status})
                </option>
              ))
            )}
          </select>
        </div>

        {/* View Toggle */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setView('inbox')}
            className={`px-4 py-2 rounded-lg font-medium ${view === 'inbox' ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Inbox
          </button>
          <button
            onClick={() => setView('outbox')}
            className={`px-4 py-2 rounded-lg font-medium ${view === 'outbox' ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Outbox
          </button>
        </div>

        <div className="bg-white rounded-lg shadow">
          {/* Message List */}
          <div className="border-b p-6 max-h-96 overflow-y-auto">
            <div className="space-y-4">
              {isLoading ? (
                <div className="text-center text-gray-500 py-8">Loading messages...</div>
              ) : messages && messages.length > 0 ? (
                messages.map((msg: Message) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-lg ${msg.status === 'unread' ? 'bg-blue-50' : 'bg-gray-50'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-primary">
                            {view === 'inbox' ? (msg.sender?.name || 'Unknown') : (msg.recipient?.name || 'Unknown')}
                          </p>
                          <span className="text-xs px-2 py-0.5 bg-gray-200 rounded">{msg.type}</span>
                          {msg.status === 'unread' && <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">Unread</span>}
                        </div>
                        <p className="font-medium text-gray-900 mb-1">{msg.subject}</p>
                        <p className="text-gray-600">{msg.content}</p>
                      </div>
                      <div className="text-right ml-4">
                        <span className="text-sm text-gray-500 block">{formatTimestamp(msg.createdAt)}</span>
                        <span className="text-xs text-gray-400 block">{formatDate(msg.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8">
                  {view === 'inbox' ? 'No messages in inbox' : 'No sent messages'}
                </div>
              )}
            </div>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSendMessage} className="p-6 border-t">
            <h3 className="text-lg font-semibold mb-4">Send Message</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <select
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                >
                  <option value="">Select recipient</option>
                  {minions?.filter((m: Minion) => m.id !== selectedMinionId).map((minion: Minion) => (
                    <option key={minion.id} value={minion.id}>
                      {minion.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type your message..."
                  rows={3}
                  className="w-full max-w-2xl px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <button
                type="submit"
                disabled={sending || !recipientId || !messageText.trim()}
                className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
