import { useCallback, useEffect } from 'react'
import { io, Socket } from 'socket.io-client'
import { useAuthStore } from '@/store/auth.store'

let socket: Socket | null = null

export const useSocket = () => {
  const token = useAuthStore((state) => state.token)

  const connect = useCallback(() => {
    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001', {
        auth: { token },
        transports: ['websocket', 'polling'],
      })
    }
    return socket
  }, [token])

  // Reconnect when token changes
  useEffect(() => {
    if (token && socket) {
      socket.auth = { token }
      socket.connect()
    } else if (!token && socket) {
      socket.disconnect()
      socket = null
    }
  }, [token])

  const disconnect = useCallback(() => {
    if (socket) {
      socket.disconnect()
      socket = null
    }
  }, [])

  return { connect, disconnect, socket }
}
