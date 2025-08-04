import io from 'socket.io-client'

class SocketService {
  constructor() {
    this.socket = null
    this.isConnected = false
  }

  connect() {
    if (this.socket) return this.socket

    this.socket = io('http://localhost:5000', {
      transports: ['websocket', 'polling'],
      timeout: 20000,
    })

    this.socket.on('connect', () => {
      console.log('Connected to backend server')
      this.isConnected = true
    })

    this.socket.on('disconnect', () => {
      console.log('Disconnected from backend server')
      this.isConnected = false
    })

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error)
      this.isConnected = false
    })

    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
    }
  }

  sendVoiceCommand(command) {
    if (this.socket && this.isConnected) {
      this.socket.emit('voice-command', { command })
    } else {
      console.warn('Socket not connected, falling back to HTTP API')
      return this.fallbackToHttp(command)
    }
  }

  async fallbackToHttp(command) {
    try {
      const response = await fetch('/api/process-command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command }),
      })
      
      if (!response.ok) {
        throw new Error('HTTP request failed')
      }
      
      const data = await response.json()
      return data.response
    } catch (error) {
      console.error('HTTP fallback failed:', error)
      return 'Sorry, I encountered an error processing your command.'
    }
  }

  onAssistantResponse(callback) {
    if (this.socket) {
      this.socket.on('assistant-response', callback)
    }
  }

  onWakeWordDetected(callback) {
    if (this.socket) {
      this.socket.on('wake-word-detected', callback)
    }
  }

  getConnectionStatus() {
    return this.isConnected
  }
}

export default new SocketService() 