import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Volume2, VolumeX, Globe, Settings as SettingsIcon, Moon, Sun } from 'lucide-react'

const SettingsPanel = ({ onClose, currentLanguage, onLanguageChange }) => {
  const [settings, setSettings] = useState({
    voiceEnabled: true,
    language: currentLanguage,
    speechRate: 0.9,
    darkMode: true,
    autoListen: false
  })

  const languages = [
    { code: 'en-US', name: 'English', flag: '🇺🇸' },
    { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳' }
  ]

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    if (key === 'language') {
      onLanguageChange(value)
    }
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
              <SettingsIcon className="w-5 h-5 text-white" />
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
          {/* Language Selection */}
          <div>
            <label className="flex items-center space-x-3 mb-3">
              <Globe className="w-5 h-5 text-primary-400" />
              <span className="text-white font-medium">Language</span>
            </label>
            <div className="grid grid-cols-1 gap-2">
              {languages.map((lang) => (
                <motion.button
                  key={lang.code}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSettingChange('language', lang.code)}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    settings.language === lang.code
                      ? 'bg-primary-500/30 border border-primary-500/50'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-lg">{lang.flag}</span>
                  <span className="text-white">{lang.name}</span>
                  {settings.language === lang.code && (
                    <div className="ml-auto w-2 h-2 bg-primary-400 rounded-full" />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Voice Settings */}
          <div>
            <label className="flex items-center space-x-3 mb-3">
              {settings.voiceEnabled ? (
                <Volume2 className="w-5 h-5 text-primary-400" />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
              <span className="text-white font-medium">Voice Response</span>
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.voiceEnabled}
                onChange={(e) => handleSettingChange('voiceEnabled', e.target.checked)}
                className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
              />
              <span className="text-gray-300 text-sm">
                {settings.voiceEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          {/* Speech Rate */}
          {settings.voiceEnabled && (
            <div>
              <label className="flex items-center space-x-3 mb-3">
                <Volume2 className="w-5 h-5 text-primary-400" />
                <span className="text-white font-medium">Speech Rate</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.speechRate}
                onChange={(e) => handleSettingChange('speechRate', parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Slow</span>
                <span>{settings.speechRate}x</span>
                <span>Fast</span>
              </div>
            </div>
          )}

          {/* Auto Listen */}
          <div>
            <label className="flex items-center space-x-3 mb-3">
              <div className="w-5 h-5 bg-primary-400 rounded-full" />
              <span className="text-white font-medium">Auto Listen</span>
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.autoListen}
                onChange={(e) => handleSettingChange('autoListen', e.target.checked)}
                className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
              />
              <span className="text-gray-300 text-sm">
                {settings.autoListen ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          {/* Dark Mode */}
          <div>
            <label className="flex items-center space-x-3 mb-3">
              {settings.darkMode ? (
                <Moon className="w-5 h-5 text-primary-400" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
              <span className="text-white font-medium">Dark Mode</span>
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={(e) => handleSettingChange('darkMode', e.target.checked)}
                className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
              />
              <span className="text-gray-300 text-sm">
                {settings.darkMode ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <div className="text-center">
            <p className="text-xs text-gray-400">
              Current Language: {languages.find(lang => lang.code === settings.language)?.name}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SettingsPanel 