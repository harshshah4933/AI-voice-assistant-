import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Wifi, WifiOff, Settings } from 'lucide-react'

const Header = ({ isConnected, showSettings, setShowSettings }) => {
  return (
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
  )
}

export default Header 