import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useVoiceRecognition } from './hooks/useVoiceRecognition'
import { processCommand } from './utils/commandProcessor'
import Header from './components/Header'
import VoiceInterface from './components/VoiceInterface'
import QuickActions from './components/QuickActions'
import ConversationSidebar from './components/ConversationSidebar'
import RightSidebar from './components/RightSidebar'
import SettingsPanel from './components/SettingsPanel'
import ModalManager from './components/ModalManager'

function App() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [conversations, setConversations] = useState([])
  const [assistantResponse, setAssistantResponse] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isConnected, setIsConnected] = useState(true)
  const [currentLanguage, setCurrentLanguage] = useState('en-US')
  const [activeModal, setActiveModal] = useState(null)

  const addConversation = (type, content, timestamp) => {
    setConversations(prev => [...prev, { type, content, timestamp }])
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

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      
      // Set language for speech synthesis
      utterance.lang = currentLanguage
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
      
      utterance.onend = () => {
        setIsSpeaking(false)
      }
      
      utterance.onerror = () => {
        setIsSpeaking(false)
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const { isListening, isSupported, transcript, toggleListening, changeLanguage, currentLanguage: voiceLanguage } = useVoiceRecognition(handleVoiceCommand, currentLanguage)

  const handleLanguageChange = (newLanguage) => {
    setCurrentLanguage(newLanguage)
    changeLanguage(newLanguage)
  }

  const handleFeatureClick = (feature) => {
    setActiveModal(feature)
  }

  const closeModal = () => {
    setActiveModal(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      <Header 
        isConnected={isConnected}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />

      {/* Main Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Conversation History */}
        <ConversationSidebar 
          conversations={conversations}
          formatTime={formatTime}
          setConversations={setConversations}
        />

        {/* Main Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <VoiceInterface 
              isListening={isListening}
              isSpeaking={isSpeaking}
              isProcessing={isProcessing}
              isSupported={isSupported}
              transcript={transcript}
              assistantResponse={assistantResponse}
              toggleListening={toggleListening}
              currentLanguage={currentLanguage}
            />

            <QuickActions handleVoiceCommand={handleVoiceCommand} />
          </div>
        </div>

        {/* Right Sidebar - Feature Icons */}
        <RightSidebar onFeatureClick={handleFeatureClick} />
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <SettingsPanel 
            onClose={() => setShowSettings(false)}
            currentLanguage={currentLanguage}
            onLanguageChange={handleLanguageChange}
          />
        )}
      </AnimatePresence>

      {/* Modal Manager */}
      <ModalManager 
        activeModal={activeModal}
        onCloseModal={closeModal}
      />
    </div>
  )
}

export default App 