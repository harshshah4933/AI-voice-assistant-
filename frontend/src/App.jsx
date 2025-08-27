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
  Zap,
  X,
  Pause,
  Square
} from 'lucide-react'
import weatherService from './services/weatherService'
import webSearchService from './services/webSearchService'
import reminderService from './services/reminderService'
import musicService from './services/musicService'
import aiService from './services/aiService'
import { processCommand } from './utils/commandProcessor'

function App() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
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

  const handleVoiceCommand = async (command) => {
    setIsProcessing(true)
    addConversation('user', command, new Date())
    
    try {
      const response = await processCommand(command)
      setAssistantResponse(response)
      addConversation('assistant', response, new Date())
      speakResponse(response)
    } catch (error) {
      console.error('Error processing command:', error)
      const errorResponse = "I'm sorry, I encountered an error processing your request."
      setAssistantResponse(errorResponse)
      addConversation('assistant', errorResponse, new Date())
    } finally {
      setIsProcessing(false)
    }
  }

  const pauseSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.pause()
      setIsPaused(true)
    }
  }

  const resumeSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.resume()
      setIsPaused(false)
    }
  }

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
      setIsPaused(false)
    }
  }

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      setIsPaused(false)
      const utterance = new SpeechSynthesisUtterance(text)
      
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
      
      utterance.onend = () => {
        setIsSpeaking(false)
        setIsPaused(false)
      }
      
      utterance.onerror = () => {
        setIsSpeaking(false)
        setIsPaused(false)
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  const addConversation = (type, content, timestamp) => {
    setConversations(prev => [...prev, { type, content, timestamp }])
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const handleFeatureClick = (feature) => {
    // Handle feature clicks for remaining functionality
    switch (feature) {
      case 'alarm':
        handleVoiceCommand('set alarm for tomorrow at 8 AM')
              break
      case 'timer':
        handleVoiceCommand('set timer for 5 minutes')
              break
      case 'notes':
        handleVoiceCommand('create voice note')
              break
            default:
        console.log('Feature clicked:', feature)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Header */}
      <header className="bg-dark-800/50 backdrop-blur-sm border-b border-gray-700 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
                <h1 className="text-xl font-bold text-white">AI Voice Assistant</h1>
            </div>
            
          <div className="flex items-center space-x-4">
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <Wifi className="w-5 h-5 text-green-400" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-400" />
              )}
              <span className="text-sm text-gray-300">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            
            {/* Settings Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              onClick={() => setShowSettings(true)}
              className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Settings className="w-5 h-5 text-white" />
              </motion.button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Conversation History */}
        <div className="w-80 bg-dark-800/30 border-r border-gray-700 p-4 overflow-y-auto">
          <ConversationHistory conversations={conversations} formatTime={formatTime} />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <VoiceInterface 
              isListening={isListening}
              isSpeaking={isSpeaking}
              isPaused={isPaused}
              isProcessing={isProcessing}
              isSupported={isSupported}
              transcript={transcript}
              assistantResponse={assistantResponse}
              toggleListening={toggleListening}
              pauseSpeaking={pauseSpeaking}
              resumeSpeaking={resumeSpeaking}
              stopSpeaking={stopSpeaking}
            />

            <QuickActions handleVoiceCommand={handleVoiceCommand} />
          </div>
        </div>

        {/* Right Sidebar - Feature Icons */}
        <div className="w-20 bg-dark-800/30 border-l border-gray-700 p-4">
          <RightSidebar onFeatureClick={handleFeatureClick} />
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

// Conversation History Component
const ConversationHistory = ({ conversations, formatTime }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <MessageCircle className="w-5 h-5 text-primary-400" />
        <h3 className="text-lg font-semibold text-white">Conversation History</h3>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No conversations yet</p>
            <p className="text-xs mt-1">Start talking to see your history here</p>
          </div>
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
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
      
      {conversations.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-400 text-center">
            {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  )
}

// Voice Interface Component
const VoiceInterface = ({ 
  isListening, 
  isSpeaking, 
  isPaused, 
  isProcessing, 
  isSupported, 
  transcript, 
  assistantResponse, 
  toggleListening, 
  pauseSpeaking, 
  resumeSpeaking, 
  stopSpeaking 
}) => {
  return (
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
                    <Mic className="w-5 h-5" />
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

                 {/* Speaking Control Buttons */}
                 <AnimatePresence>
                   {isSpeaking && (
                     <div className="flex items-center justify-center space-x-3 mt-4">
                       {/* Pause/Resume Button */}
                       <motion.button
                         initial={{ opacity: 0, scale: 0.8 }}
                         animate={{ opacity: 1, scale: 1 }}
                         exit={{ opacity: 0, scale: 0.8 }}
                         whileHover={{ scale: 1.1 }}
                         whileTap={{ scale: 0.9 }}
                         onClick={isPaused ? resumeSpeaking : pauseSpeaking}
                         className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                           isPaused 
                             ? 'bg-green-500 hover:bg-green-600 shadow-green-500/50' 
                             : 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/50'
                         }`}
                         title={isPaused ? 'Resume speaking' : 'Pause speaking'}
                       >
                         {isPaused ? (
                           <Play className="w-5 h-5 text-white" />
                         ) : (
                           <Pause className="w-5 h-5 text-white" />
                         )}
                       </motion.button>

                       {/* Stop Button */}
                       <motion.button
                         initial={{ opacity: 0, scale: 0.8 }}
                         animate={{ opacity: 1, scale: 1 }}
                         exit={{ opacity: 0, scale: 0.8 }}
                         whileHover={{ scale: 1.1 }}
                         whileTap={{ scale: 0.9 }}
                         onClick={stopSpeaking}
                         className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-500/50 transition-all duration-300"
                         title="Stop speaking"
                       >
                         <Square className="w-5 h-5 text-white" />
                       </motion.button>
                     </div>
                   )}
                 </AnimatePresence>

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
              <span className="text-gray-300">"What's the weather like?"</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
              <span className="text-gray-300">"Set a reminder for tomorrow at 9 AM"</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
              <span className="text-gray-300">"Open YouTube"</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
              <span className="text-gray-300">"Open Spotify"</span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
                       <span className="text-gray-300">"Calculate 5 plus 3"</span>
                     </div>
                                          <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary-400 rounded-full" />
               <span className="text-gray-300">"Open ChatGPT"</span>
                      </div>
                                             <div className="flex items-center space-x-2">
                         <div className="w-2 h-2 bg-primary-400 rounded-full" />
                <span className="text-gray-300">"Ask ChatGPT about AI"</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary-400 rounded-full" />
                <span className="text-gray-300">"Translate hello to French"</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary-400 rounded-full" />
                <span className="text-gray-300">"Open Gemini"</span>
                        </div>
                  </div>
                </div>
              </motion.div>
            </div>
  )
}

// Quick Actions Component
const QuickActions = ({ handleVoiceCommand }) => {
  const actions = [
    { icon: Clock, label: 'Time', command: 'What time is it?' },
    { icon: Cloud, label: 'Weather', command: 'What\'s the weather like?' },
    { icon: Calculator, label: 'Calculator', command: 'Calculate 5 plus 3' },
    { icon: Search, label: 'Search', command: 'Search for technology news' },
    { icon: Music, label: 'Music', command: 'Open Spotify' },
    { icon: Bell, label: 'Reminder', command: 'Set a reminder for tomorrow at 9 AM' },
    { icon: Play, label: 'YouTube', command: 'Open YouTube' },
    { icon: Sparkles, label: 'ChatGPT', command: 'Open ChatGPT' },
    { icon: Monitor, label: 'Gemini', command: 'Open Gemini' },
    { icon: Search, label: 'Ask ChatGPT', command: 'Ask ChatGPT about artificial intelligence' },
    { icon: Globe, label: 'Translate', command: 'Translate hello to Spanish' }
  ]

  return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
              className="glass-effect rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {actions.map((action, index) => (
                <motion.button
            key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
            onClick={() => handleVoiceCommand(action.command)}
            className="p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-center"
                >
            <action.icon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <span className="text-sm text-white">{action.label}</span>
                </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

// Right Sidebar Component
const RightSidebar = ({ onFeatureClick }) => {
  const features = [
    { icon: Bell, label: 'Alarm', action: 'alarm' },
    { icon: Timer, label: 'Timer', action: 'timer' },
    { icon: MessageCircle, label: 'Notes', action: 'notes' }
  ]

  return (
    <div className="space-y-4">
      {features.map((feature, index) => (
                <motion.button
          key={index}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onFeatureClick(feature.action)}
          className="w-12 h-12 bg-white/10 rounded-xl hover:bg-white/20 transition-colors flex items-center justify-center group relative"
          title={feature.label}
        >
          <feature.icon className="w-6 h-6 text-primary-400" />
          
          {/* Tooltip */}
          <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-dark-700 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            {feature.label}
          </div>
                </motion.button>
      ))}
    </div>
  )
}

// Settings Panel Component
const SettingsPanel = ({ onClose }) => {
  const [settings, setSettings] = useState({
    voiceEnabled: true,
    language: 'en-US',
    speechRate: 0.9,
    darkMode: true,
    autoListen: false
  })

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-effect rounded-3xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Settings</h2>
              <p className="text-sm text-gray-300">Voice Assistant Configuration</p>
            </div>
          </div>
                <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
                </motion.button>
        </div>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Voice Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-primary-400" />
              <span>Voice Settings</span>
            </h3>
            
            {/* Voice Enabled */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Voice Response</p>
                <p className="text-sm text-gray-300">Enable text-to-speech</p>
              </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                onClick={() => handleSettingChange('voiceEnabled', !settings.voiceEnabled)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.voiceEnabled ? 'bg-primary-500' : 'bg-gray-600'
                }`}
              >
                <motion.div
                  layout
                  className={`w-5 h-5 bg-white rounded-full shadow-md ${
                    settings.voiceEnabled ? 'ml-6' : 'ml-0.5'
                  }`}
                />
                </motion.button>
            </div>

            {/* Speech Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-white font-medium">Speech Rate</p>
                <span className="text-sm text-gray-300">{settings.speechRate}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.speechRate}
                onChange={(e) => handleSettingChange('speechRate', parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Language Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <Languages className="w-5 h-5 text-primary-400" />
              <span>Language</span>
            </h3>
            
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="hi-IN">Hindi</option>
              <option value="gu-IN">Gujarati</option>
            </select>
          </div>

          {/* Interface Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <Settings className="w-5 h-5 text-primary-400" />
              <span>Interface</span>
            </h3>
            
            {/* Dark Mode */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {settings.darkMode ? (
                  <Moon className="w-5 h-5 text-primary-400" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-400" />
                )}
                <div>
                  <p className="text-white font-medium">Dark Mode</p>
                  <p className="text-sm text-gray-300">Use dark theme</p>
                </div>
              </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                onClick={() => handleSettingChange('darkMode', !settings.darkMode)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.darkMode ? 'bg-primary-500' : 'bg-gray-600'
                }`}
              >
                <motion.div
                  layout
                  className={`w-5 h-5 bg-white rounded-full shadow-md ${
                    settings.darkMode ? 'ml-6' : 'ml-0.5'
                  }`}
                />
                </motion.button>
            </div>

            {/* Auto Listen */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Auto Listen</p>
                <p className="text-sm text-gray-300">Start listening automatically</p>
              </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                onClick={() => handleSettingChange('autoListen', !settings.autoListen)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.autoListen ? 'bg-primary-500' : 'bg-gray-600'
                }`}
              >
                <motion.div
                  layout
                  className={`w-5 h-5 bg-white rounded-full shadow-md ${
                    settings.autoListen ? 'ml-6' : 'ml-0.5'
                  }`}
                />
                </motion.button>
            </div>
          </div>
        </div>
                
        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex space-x-3">
                <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-medium transition-colors"
            >
              Cancel
                </motion.button>
                <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors"
            >
              Save Changes
                </motion.button>
              </div>
              </div>
                    </motion.div>
                      </motion.div>
  )
}

export default App 