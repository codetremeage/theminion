import { useCallback } from 'react'
import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null

export const useSocket = () => {
  const connect = useCallback(() => {
    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001')
    }
    return socket
  }, [])

  const disconnect = useCallback(() => {
    if (socket) {
      socket.disconnect()
      socket = null
    }
  }, [])

  return { connect, disconnect, socket }
}
