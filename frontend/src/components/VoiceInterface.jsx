import React from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff } from 'lucide-react'

const VoiceInterface = ({ 
  isListening, 
  isSpeaking, 
  isProcessing, 
  isSupported, 
  transcript, 
  assistantResponse, 
  toggleListening 
}) => {
  return (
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
  )
}

export default VoiceInterface 