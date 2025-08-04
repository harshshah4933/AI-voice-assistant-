import React from 'react'
import { motion } from 'framer-motion'
import {
  Music, Play, Zap, Languages, MessageCircle, Clock,
  Lightbulb, Thermometer, Shield, Home, Sun, Moon,
  Cloud, Timer, Laugh, Calculator, Search, HelpCircle
} from 'lucide-react'

const QuickActions = ({ handleVoiceCommand }) => {
  const actions = [
    // Music & Entertainment
    { icon: Music, label: 'Spotify', command: 'Play top hits on Spotify' },
    { icon: Play, label: 'YouTube', command: 'Watch music on YouTube' },
    { icon: Zap, label: 'Radio', command: 'Play pop radio' },
    
    // AI & Translation
    { icon: Languages, label: 'Translate', command: 'Translate hello to Spanish' },
    { icon: MessageCircle, label: 'Voice Note', command: 'Note buy groceries tomorrow' },
    { icon: Clock, label: 'Task', command: 'Task finish project report' },
    
    // Smart Home
    { icon: Lightbulb, label: 'Lights', command: 'Turn on living room lights' },
    { icon: Thermometer, label: 'Thermostat', command: 'Set temperature to 72' },
    { icon: Shield, label: 'Security', command: 'Arm alarm' },
    
    // Smart Scenes
    { icon: Home, label: 'Movie Mode', command: 'Activate movie mode' },
    { icon: Sun, label: 'Good Morning', command: 'Good morning' },
    { icon: Moon, label: 'Good Night', command: 'Good night' },
    
    // System & Utilities
    { icon: Cloud, label: 'Weather', command: 'Weather in London' },
    { icon: Timer, label: 'Timer', command: 'Set timer for 5 minutes' },
    { icon: Laugh, label: 'Joke', command: 'Tell me a joke' },
    { icon: Calculator, label: 'Math', command: 'Calculate 5 plus 3' },
    { icon: Search, label: 'Search', command: 'Search for pizza' },
    { icon: HelpCircle, label: 'Help', command: 'Help' }
  ]

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action, index) => {
          const IconComponent = action.icon
          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleVoiceCommand(action.command)}
              className="flex items-center space-x-2 p-3 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 transition-colors"
            >
              <IconComponent className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-white">{action.label}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default QuickActions 