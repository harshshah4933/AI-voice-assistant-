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
      <header className="glass-effect border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">AI Voice Assistant</h1>
                <p className="text-sm text-gray-300">Powered by AI</p>
              </div>
            </div>
            
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
              <span className="text-sm text-gray-300">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
              {isConnected ? (
                <Wifi className="w-4 h-4 text-green-400" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-400" />
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 rounded-lg glass-effect hover:bg-white/20 transition-colors"
              >
                <Settings className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Voice Assistant */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* Main Voice Interface */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect rounded-3xl p-8 text-center"
              >
                {/* Assistant Avatar */}
                <div className="relative mb-8">
                  <motion.div
                    animate={isListening ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 2, repeat: isListening ? Infinity : 0 }}
                    className="relative mx-auto w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center"
                  >
                    <Sparkles className="w-16 h-16 text-white" />
                    
                    {/* Pulse rings when listening */}
                    <AnimatePresence>
                      {isListening && (
                        <>
                          <motion.div
                            initial={{ scale: 0.8, opacity: 1 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 border-2 border-primary-400 rounded-full"
                          />
                          <motion.div
                            initial={{ scale: 0.8, opacity: 1 }}
                            animate={{ scale: 2.5, opacity: 0 }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                            className="absolute inset-0 border-2 border-primary-300 rounded-full"
                          />
                        </>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  
                  {/* Status indicator */}
                  <div className="mt-4">
                    <AnimatePresence mode="wait">
                      {isListening ? (
                        <motion.div
                          key="listening"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center justify-center space-x-2 text-primary-400"
                        >
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <div className="w-5 h-5 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
                          </motion.div>
                          <span className="text-sm font-medium">Listening...</span>
                        </motion.div>
                      ) : isProcessing ? (
                        <motion.div
                          key="processing"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center justify-center space-x-2 text-yellow-400"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full" />
                          </motion.div>
                          <span className="text-sm font-medium">Processing...</span>
                        </motion.div>
                      ) : isSpeaking ? (
                        <motion.div
                          key="speaking"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center justify-center space-x-2 text-green-400"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                          >
                            <Volume2 className="w-5 h-5" />
                          </motion.div>
                          <span className="text-sm font-medium">Speaking...</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="text-gray-400 text-sm"
                        >
                          Click to start listening
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Voice Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleListening}
                  disabled={!isSupported || isProcessing}
                  className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50' 
                      : 'bg-primary-500 hover:bg-primary-600 shadow-lg shadow-primary-500/50'
                  } ${!isSupported || isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <AnimatePresence mode="wait">
                    {isListening ? (
                      <motion.div
                        key="mic-off"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <MicOff className="w-8 h-8 text-white" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="mic"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Mic className="w-8 h-8 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Transcript Display */}
                <AnimatePresence>
                  {transcript && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-6 p-4 bg-white/10 rounded-lg"
                    >
                      <p className="text-white text-lg">{transcript}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Assistant Response */}
                <AnimatePresence>
                  {assistantResponse && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-6 p-4 bg-primary-500/20 rounded-lg border border-primary-500/30"
                    >
                      <p className="text-white text-lg">{assistantResponse}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Voice Commands Help */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-effect rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Voice Commands</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
                      <span className="text-gray-300">"What time is it?"</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
                      <span className="text-gray-300">"What's the date?"</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
                      <span className="text-gray-300">"Tell me a joke"</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
                      <span className="text-gray-300">"Hello" or "Hi"</span>
                    </div>
                                         <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"Weather in London"</span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"Search for pizza"</span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"Calculate 5 plus 3"</span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"Help"</span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"What can you do?"</span>
                     </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-2xl p-6"
            >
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
            </motion.div>

            {/* Conversation History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-effect rounded-2xl p-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="w-5 h-5 text-primary-400" />
                <h3 className="text-lg font-semibold text-white">Conversation History</h3>
              </div>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <AnimatePresence>
                  {conversations.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 text-gray-400"
                    >
                      <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm">No conversations yet</p>
                      <p className="text-xs mt-1">Start talking to see your history here</p>
                    </motion.div>
                  ) : (
                    conversations.map((conversation, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex space-x-3 ${
                          conversation.type === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {conversation.type === 'assistant' && (
                          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                        )}
                        
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                            conversation.type === 'user'
                              ? 'bg-primary-500 text-white'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          <p className="text-sm">{conversation.content}</p>
                          <div className="flex items-center space-x-1 mt-1">
                            <Clock className="w-3 h-3 opacity-50" />
                            <span className="text-xs opacity-50">
                              {formatTime(conversation.timestamp)}
                            </span>
                          </div>
                        </div>
                        
                        {conversation.type === 'user' && (
                          <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <div className="w-4 h-4 text-white font-bold">U</div>
                          </div>
                        )}
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
              
              {conversations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-xs text-gray-400 text-center">
                    {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App 