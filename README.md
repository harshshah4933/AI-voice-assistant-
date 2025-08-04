# AI Voice Assistant

A free, open-source AI Voice Assistant built with React and Node.js using only free tools and APIs.

## Features

- 🎤 Real-time voice recognition (Web Speech API)
- 🔊 Text-to-speech synthesis (ResponsiveVoice.js)
- 🤖 Smart responses using local AI processing
- 🌐 Voice-controlled web browsing
- ⏰ Time, weather, and utility commands
- 🎮 Interactive voice commands

## Tech Stack

### Frontend
- React 18
- Web Speech API (free)
- ResponsiveVoice.js (free)
- Socket.io for real-time communication

### Backend
- Node.js + Express
- Socket.io for WebSocket connections
- Free APIs integration
- Local AI processing

## Getting Started

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

3. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

4. Start the frontend:
   ```bash
   cd frontend
   npm start
   ```

## Voice Commands

- "Hey Assistant" - Wake up the assistant
- "What time is it?" - Get current time
- "What's the weather?" - Get weather information
- "Tell me a joke" - Get a random joke
- "Search for [query]" - Web search
- "Open [website]" - Navigate to websites

## Free Tools Used

- Web Speech API (built into browsers)
- ResponsiveVoice.js (free tier)
- Free weather APIs
- Local AI processing
- Cursor Pro AI integration

## License

MIT License 