import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Settings, 
  MessageCircle, 
  Clock, 
  Calendar,
  Laugh,
  HelpCircle,
  Sparkles,
  Wifi,
  WifiOff,
  Calculator,
  Cloud,
  Search,
  Play,
  Bell,
  Timer,
  Monitor,
  Music,
  Languages,
  Home,
  Lightbulb,
  Thermometer,
  Shield,
  Coffee,
  Sun,
  Moon,
  Zap
} from 'lucide-react'
import weatherService from './services/weatherService'
import webSearchService from './services/webSearchService'
import systemControlService from './services/systemControlService'
import reminderService from './services/reminderService'
import musicService from './services/musicService'
import aiService from './services/aiService'
import smartHomeService from './services/smartHomeService'
import SettingsPanel from './components/SettingsPanel'

function App() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [conversations, setConversations] = useState([])
  const [assistantResponse, setAssistantResponse] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isConnected, setIsConnected] = useState(true) // Set to true since we're working locally
  const [transcript, setTranscript] = useState('')
  const [recognition, setRecognition] = useState(null)
  const [isSupported, setIsSupported] = useState(false)

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = 'en-US'
      
      recognitionInstance.onstart = () => {
        console.log('Voice recognition started')
        setIsListening(true)
      }
      
      recognitionInstance.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }
        
        setTranscript(finalTranscript || interimTranscript)
        
        if (finalTranscript) {
          handleVoiceCommand(finalTranscript)
          setTranscript('')
        }
      }
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }
      
      recognitionInstance.onend = () => {
        console.log('Voice recognition ended')
        setIsListening(false)
      }
      
      setRecognition(recognitionInstance)
      setIsSupported(true)
    } else {
      setIsSupported(false)
    }
  }, [])

  const addConversation = (type, content, timestamp) => {
    setConversations(prev => [...prev, { type, content, timestamp }])
  }

  const handleVoiceCommand = async (command) => {
    addConversation('user', command, new Date())
    setIsProcessing(true)
    
    try {
      // Process command locally for now
      const response = await processCommand(command)
      setAssistantResponse(response)
      addConversation('assistant', response, new Date())
      setIsProcessing(false)
      setIsSpeaking(true)
      
      // Speak the response
      speakResponse(response)
      
      setTimeout(() => {
        setIsSpeaking(false)
      }, 3000)
    } catch (error) {
      console.error('Error processing command:', error)
      const errorResponse = 'Sorry, I encountered an error processing your command.'
      setAssistantResponse(errorResponse)
      addConversation('assistant', errorResponse, new Date())
      setIsProcessing(false)
    }
  }

  const processCommand = async (command) => {
    const lowerCommand = command.toLowerCase()
    
    // Wake word detection
    if (lowerCommand.includes('hey assistant') || lowerCommand.includes('hello assistant')) {
      return 'Hello! I\'m listening. How can I help you?'
    }
    
    // System control - Open apps/websites
    const appName = systemControlService.extractAppName(command)
    console.log('Extracted app name:', appName, 'from command:', command)
    if (appName) {
      try {
        const result = await systemControlService.openApp(appName)
        console.log('System control result:', result)
        return result
      } catch (error) {
        console.error('System control error:', error)
        return "Sorry, I couldn't open that application."
      }
    }
    
    // Music & Entertainment functionality
    const musicCommand = musicService.extractMusicCommand(command)
    if (musicCommand) {
      try {
        return await musicService.playSpotify(musicCommand.query)
      } catch (error) {
        return "Sorry, I couldn't play that music."
      }
    }
    
    const youtubeCommand = musicService.extractYouTubeCommand(command)
    if (youtubeCommand) {
      try {
        return await musicService.playYouTube(youtubeCommand.query)
      } catch (error) {
        return "Sorry, I couldn't search YouTube."
      }
    }
    
    const podcastCommand = musicService.extractPodcastCommand(command)
    if (podcastCommand) {
      try {
        return await musicService.playPodcast(podcastCommand.query)
      } catch (error) {
        return "Sorry, I couldn't find that podcast."
      }
    }
    
    const radioCommand = musicService.extractRadioCommand(command)
    if (radioCommand) {
      try {
        return await musicService.playRadio(radioCommand.query)
      } catch (error) {
        return "Sorry, I couldn't play that radio station."
      }
    }
    
    // AI & Translation functionality
    const translationCommand = aiService.extractTranslationCommand(command)
    if (translationCommand) {
      try {
        return await aiService.translateText(translationCommand.text, translationCommand.targetLanguage)
      } catch (error) {
        return "Sorry, I couldn't translate that text."
      }
    }
    
    const voiceNoteCommand = aiService.extractVoiceNoteCommand(command)
    if (voiceNoteCommand) {
      try {
        return await aiService.createVoiceNote(voiceNoteCommand)
      } catch (error) {
        return "Sorry, I couldn't create that voice note."
      }
    }
    
    const taskCommand = aiService.extractTaskCommand(command)
    if (taskCommand) {
      try {
        return await aiService.createTask(taskCommand)
      } catch (error) {
        return "Sorry, I couldn't create that task."
      }
    }
    
    // Smart Home functionality
    const lightCommand = smartHomeService.extractLightCommand(command)
    if (lightCommand) {
      try {
        return await smartHomeService.controlLights(lightCommand.room, lightCommand.action)
      } catch (error) {
        return "Sorry, I couldn't control the lights."
      }
    }
    
    const thermostatCommand = smartHomeService.extractThermostatCommand(command)
    if (thermostatCommand) {
      try {
        return await smartHomeService.controlThermostat(thermostatCommand.action, thermostatCommand.temperature)
      } catch (error) {
        return "Sorry, I couldn't control the thermostat."
      }
    }
    
    const securityCommand = smartHomeService.extractSecurityCommand(command)
    if (securityCommand) {
      try {
        return await smartHomeService.controlSecurity(securityCommand.action)
      } catch (error) {
        return "Sorry, I couldn't control the security system."
      }
    }
    
    const sceneCommand = smartHomeService.extractSceneCommand(command)
    if (sceneCommand) {
      try {
        return await smartHomeService.activateScene(sceneCommand)
      } catch (error) {
        return "Sorry, I couldn't activate that scene."
      }
    }
    
    // System control - System commands
    const systemCommand = systemControlService.extractSystemCommand(command)
    if (systemCommand) {
      try {
        return await systemControlService.executeSystemCommand(systemCommand)
      } catch (error) {
        return "Sorry, I couldn't execute that system command."
      }
    }
    
    // Reminder functionality
    const reminderInfo = reminderService.extractReminderInfo(command)
    if (reminderInfo && reminderInfo.time) {
      try {
        return await reminderService.setReminder(reminderInfo.text, reminderInfo.time)
      } catch (error) {
        return "Sorry, I couldn't set that reminder."
      }
    }
    
    // Timer functionality
    const timerInfo = reminderService.extractTimerInfo(command)
    if (timerInfo && timerInfo.duration) {
      try {
        return await reminderService.setTimer(timerInfo.duration, timerInfo.label)
      } catch (error) {
        return "Sorry, I couldn't set that timer."
      }
    }
    
    // Alarm functionality
    const alarmInfo = reminderService.extractAlarmInfo(command)
    if (alarmInfo && alarmInfo.time) {
      try {
        return await reminderService.setAlarm(alarmInfo.time, alarmInfo.label)
      } catch (error) {
        return "Sorry, I couldn't set that alarm."
      }
    }
    
    // Weather functionality
    if (lowerCommand.includes('weather') || lowerCommand.includes('temperature')) {
      try {
        const cityMatch = command.match(/weather (?:in|for|at) (\w+)/i)
        const city = cityMatch ? cityMatch[1] : 'your location'
        const weather = await weatherService.getWeather(city)
        return weatherService.formatWeatherResponse(weather)
      } catch (error) {
        return "Sorry, I couldn't get the weather information right now."
      }
    }
    
    // Web search functionality
    const searchQuery = webSearchService.extractSearchQuery(command)
    if (searchQuery) {
      try {
        const searchResult = await webSearchService.search(searchQuery)
        return webSearchService.formatSearchResponse(searchResult)
      } catch (error) {
        return "Sorry, I couldn't perform the search right now."
      }
    }
    
    // Calculator functionality
    if (lowerCommand.includes('calculate') || lowerCommand.includes('math') || lowerCommand.includes('+') || lowerCommand.includes('-') || lowerCommand.includes('*') || lowerCommand.includes('/')) {
      try {
        // Extract numbers and operations
        const numbers = command.match(/\d+/g)
        const operations = command.match(/(plus|minus|times|divided by|multiply|add|subtract|\+|\-|\*|\/)/gi)
        
        if (numbers && numbers.length >= 2 && operations) {
          const num1 = parseInt(numbers[0])
          const num2 = parseInt(numbers[1])
          const op = operations[0].toLowerCase()
          
          let result
          let operationText
          
          switch (op) {
            case 'plus':
            case 'add':
            case '+':
              result = num1 + num2
              operationText = 'plus'
              break
            case 'minus':
            case 'subtract':
            case '-':
              result = num1 - num2
              operationText = 'minus'
              break
            case 'times':
            case 'multiply':
            case '*':
              result = num1 * num2
              operationText = 'times'
              break
            case 'divided by':
            case '/':
              result = num1 / num2
              operationText = 'divided by'
              break
            default:
              return "I can perform basic math operations: plus, minus, times, and divided by."
          }
          
          return `The result of ${num1} ${operationText} ${num2} is ${result}`
        } else {
          return "I can help with basic math. Try saying something like 'calculate 5 plus 3' or 'what is 10 times 2'"
        }
      } catch (error) {
        return "I'm sorry, I couldn't understand the calculation. Please try again."
      }
    }
    
    if (lowerCommand.includes('time') || lowerCommand.includes('what time')) {
      return `The current time is ${new Date().toLocaleTimeString()}`
    }
    
    if (lowerCommand.includes('date') || lowerCommand.includes('what day')) {
      return `Today is ${new Date().toLocaleDateString()}`
    }
    
    if (lowerCommand.includes('joke') || lowerCommand.includes('funny')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? Because he was outstanding in his field!",
        "What do you call a fake noodle? An impasta!",
        "Why don't eggs tell jokes? They'd crack each other up!",
        "What do you call a bear with no teeth? A gummy bear!"
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }
    
    if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
      return 'Hello! How can I assist you today?'
    }
    
    if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
      return 'I can help you with music (Spotify, YouTube, podcasts, radio), translation, voice notes, tasks, smart home control (lights, thermostat, security), system control, reminders, timers, alarms, weather, search, calculations, jokes, and much more! Try saying "play top hits on Spotify", "translate hello to Spanish", "turn on living room lights", or "activate movie mode"!'
    }
    
    // Try AI service for intelligent responses
    const aiResponse = await aiService.getIntelligentResponse(command)
    if (aiResponse) {
      return aiResponse
    }
    
    return `I heard you say: "${command}". I can help with music, translation, smart home control, tasks, voice notes, system control, reminders, timers, alarms, weather, search, calculations, and more! Try saying "help" to see what I can do.`
  }

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
      speechSynthesis.speak(utterance)
    }
  }

  const toggleListening = () => {
    if (!isSupported) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.')
      return
    }
    
    if (isListening) {
      recognition.stop()
    } else {
      recognition.start()
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-dark-800/50 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-primary-400" />
            <h1 className="text-xl font-bold text-white">AI Voice Assistant</h1>
          </div>
          <div className="flex items-center space-x-2">
            {isConnected ? (
              <Wifi className="w-4 h-4 text-green-400" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-400" />
            )}
            <span className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center space-x-2 p-2 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
        >
          <Settings className="w-5 h-5 text-primary-400" />
          <span className="text-sm text-white">Settings</span>
        </motion.button>
      </header>

      {/* Main Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Conversation History */}
        <div className="w-80 bg-dark-800/50 backdrop-blur-sm border-r border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <MessageCircle className="w-5 h-5 text-primary-400 mr-2" />
              Conversation History
            </h3>
            <button 
              onClick={() => setConversations([])}
              className="text-xs text-gray-400 hover:text-white bg-gray-700 px-2 py-1 rounded"
            >
              Clear All
            </button>
          </div>
          
          <div className="space-y-3 h-[calc(100vh-140px)] overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="text-center py-8">
                <MessageCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">No conversations yet</p>
                <p className="text-gray-500 text-xs">Start talking to see your history!</p>
              </div>
            ) : (
              conversations.map((conversation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${conversation.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[280px] px-3 py-2 rounded-lg text-sm ${
                    conversation.type === 'user' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-gray-700 text-white'
                  }`}>
                    <p className="text-xs">{conversation.content}</p>
                    <p className="text-xs opacity-70 mt-1">{formatTime(conversation.timestamp)}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {/* Voice Assistant Interface */}
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-gray-700">
              <div className="text-center mb-8">
                <motion.div
                  animate={isListening ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 1, repeat: isListening ? Infinity : 0 }}
                  className="relative inline-block"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleListening}
                    disabled={!isSupported}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isListening 
                        ? 'bg-red-500 shadow-lg shadow-red-500/50' 
                        : 'bg-primary-500 hover:bg-primary-600 shadow-lg shadow-primary-500/50'
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="w-8 h-8 text-white" />
                    ) : (
                      <Mic className="w-8 h-8 text-white" />
                    )}
                  </motion.button>
                  
                  {isListening && (
                    <motion.div
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border-4 border-red-400/30"
                    />
                  )}
                </motion.div>
                
                <div className="mt-4">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {isListening ? 'Listening...' : 'Tap to Speak'}
                  </h2>
                  <p className="text-gray-400">
                    {isListening ? 'I\'m listening to you...' : 'Click the microphone to start'}
                  </p>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="flex items-center justify-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-400' : 'bg-gray-500'}`} />
                  <span className="text-sm text-gray-400">
                    {isListening ? 'Listening' : 'Ready'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-blue-400' : 'bg-gray-500'}`} />
                  <span className="text-sm text-gray-400">
                    {isSpeaking ? 'Speaking' : 'Silent'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isProcessing ? 'bg-yellow-400' : 'bg-gray-500'}`} />
                  <span className="text-sm text-gray-400">
                    {isProcessing ? 'Processing' : 'Idle'}
                  </span>
                </div>
              </div>

              {/* Transcript Display */}
              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-dark-700/50 rounded-lg p-4 mb-6"
                >
                  <p className="text-white text-center">
                    <span className="text-gray-400">You said:</span> {transcript}
                  </p>
                </motion.div>
              )}

              {/* Assistant Response */}
              {assistantResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-primary-500/20 rounded-lg p-4 mb-6 border border-primary-500/30"
                >
                  <p className="text-white text-center">
                    <span className="text-primary-400">Assistant:</span> {assistantResponse}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-3 gap-3">
                {/* Music & Entertainment */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Play top hits on Spotify')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Music className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Spotify</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Watch music on YouTube')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Play className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">YouTube</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Play pop radio')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Zap className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Radio</span>
                </motion.button>
                
                {/* AI & Translation */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Translate hello to Spanish')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Languages className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Translate</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Note buy groceries tomorrow')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Voice Note</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Task finish project report')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Clock className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Task</span>
                </motion.button>
                
                {/* Smart Home */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Turn on living room lights')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Lightbulb className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Lights</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Set temperature to 72')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Thermometer className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Thermostat</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Arm alarm')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Shield className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Security</span>
                </motion.button>
                
                {/* Smart Scenes */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Activate movie mode')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Home className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Movie Mode</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Good morning')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Sun className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Good Morning</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Good night')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Moon className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Good Night</span>
                </motion.button>
                
                {/* System & Utilities */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Weather in London')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Cloud className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Weather</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Set timer for 5 minutes')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Timer className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Timer</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Tell me a joke')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Laugh className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Joke</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Calculate 5 plus 3')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Math</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Search for pizza')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <Search className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Search</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVoiceCommand('Help')}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
                >
                  <HelpCircle className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-white">Help</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <SettingsPanel onClose={() => setShowSettings(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App 