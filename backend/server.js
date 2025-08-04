const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const axios = require('axios');
const VoiceProcessor = require('./utils/voiceProcessor');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Initialize voice processor
const voiceProcessor = new VoiceProcessor();

// Middleware
app.use(cors());
app.use(express.json());

// Basic routes
app.get('/', (req, res) => {
  res.json({ message: 'AI Voice Assistant Backend is running!' });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Voice command processing
app.post('/api/process-command', async (req, res) => {
  try {
    const { command } = req.body;
    const response = await voiceProcessor.processCommand(command);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Weather API (free)
app.get('/api/weather', async (req, res) => {
  try {
    const { city = 'London' } = req.query;
    // Using a free weather API
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_FREE_API_KEY&units=metric`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Weather service unavailable' });
  }
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Handle voice commands from frontend
  socket.on('voice-command', async (data) => {
    try {
      const { command } = data;
      console.log('Received voice command:', command);
      
      const response = await voiceProcessor.processCommand(command);
      
      // Send response back to frontend
      socket.emit('assistant-response', {
        text: response,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      socket.emit('assistant-response', {
        text: 'Sorry, I encountered an error processing your command.',
        timestamp: new Date().toISOString()
      });
    }
  });

  // Handle wake word detection
  socket.on('wake-word-detected', () => {
    console.log('Wake word detected!');
    socket.emit('assistant-response', {
      text: 'Hello! I\'m listening. How can I help you?',
      timestamp: new Date().toISOString()
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 AI Voice Assistant Backend running on port ${PORT}`);
  console.log(`📡 Socket.io server ready for real-time communication`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
}); 