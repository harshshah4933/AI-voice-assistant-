import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Wifi, WifiOff, Settings, Globe } from 'lucide-react'

const Header = ({ isConnected, showSettings, setShowSettings, currentLanguage, onLanguageChange }) => {
  const languages = [
    { code: 'en-US', name: 'English', flag: '🇺🇸' },
    { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳' }
  ]

  const currentLang = languages.find(lang => lang.code === currentLanguage) || languages[0]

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
      
      <div className="flex items-center space-x-3">
        {/* Language Selector */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 p-2 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
            onClick={() => {
              const currentIndex = languages.findIndex(lang => lang.code === currentLanguage)
              const nextIndex = (currentIndex + 1) % languages.length
              onLanguageChange(languages[nextIndex].code)
            }}
          >
            <Globe className="w-4 h-4 text-primary-400" />
            <span className="text-lg">{currentLang.flag}</span>
            <span className="text-sm text-white hidden sm:inline">{currentLang.name}</span>
          </motion.button>
        </div>

        {/* Settings Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center space-x-2 p-2 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
        >
          <Settings className="w-5 h-5 text-primary-400" />
          <span className="text-sm text-white">Settings</span>
        </motion.button>
      </div>
    </header>
  )
}

export default Header 