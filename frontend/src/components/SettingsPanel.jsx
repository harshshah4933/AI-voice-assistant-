import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Volume2, VolumeX, Globe, Settings as SettingsIcon, Moon, Sun } from 'lucide-react'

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
              <Globe className="w-5 h-5 text-primary-400" />
              <span>Language</span>
            </h3>
            
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="it-IT">Italian</option>
            </select>
          </div>

          {/* Interface Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <SettingsIcon className="w-5 h-5 text-primary-400" />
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

export default SettingsPanel 