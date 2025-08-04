import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bell, FileText, Timer, Calendar, Music, Home, 
  Settings, Search, Calculator, Globe, Clock, 
  Lightbulb, Thermometer, Shield, Coffee
} from 'lucide-react'

const RightSidebar = ({ onFeatureClick }) => {
  const features = [
    {
      id: 'alarms',
      icon: Bell,
      label: 'Alarms',
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      description: 'Set and manage alarms'
    },
    {
      id: 'notes',
      icon: FileText,
      label: 'Notes',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      description: 'Create voice notes'
    },
    {
      id: 'timers',
      icon: Timer,
      label: 'Timers',
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      description: 'Set countdown timers'
    },
    {
      id: 'calendar',
      icon: Calendar,
      label: 'Calendar',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      description: 'View schedule'
    },
    {
      id: 'music',
      icon: Music,
      label: 'Music',
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/20',
      description: 'Music controls'
    },
    {
      id: 'smart-home',
      icon: Home,
      label: 'Smart Home',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
      description: 'Control devices'
    },
    {
      id: 'weather',
      icon: Thermometer,
      label: 'Weather',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
      description: 'Weather info'
    },
    {
      id: 'search',
      icon: Search,
      label: 'Search',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      description: 'Web search'
    },
    {
      id: 'calculator',
      icon: Calculator,
      label: 'Calculator',
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/20',
      description: 'Quick calculations'
    },
    {
      id: 'lights',
      icon: Lightbulb,
      label: 'Lights',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      description: 'Control lights'
    },
    {
      id: 'security',
      icon: Shield,
      label: 'Security',
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      description: 'Security system'
    },
    {
      id: 'scenes',
      icon: Coffee,
      label: 'Scenes',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/20',
      description: 'Smart scenes'
    }
  ]

  return (
    <div className="w-16 bg-dark-800/50 backdrop-blur-sm border-l border-gray-700 p-2">
      <div className="space-y-3">
        {features.map((feature, index) => {
          const IconComponent = feature.icon
          return (
            <motion.button
              key={feature.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onFeatureClick(feature)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${feature.bgColor} hover:bg-opacity-40 group relative`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <IconComponent className={`w-6 h-6 ${feature.color}`} />
              
              {/* Tooltip */}
              <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                <div className="flex items-center space-x-2">
                  <IconComponent className={`w-4 h-4 ${feature.color}`} />
                  <span>{feature.label}</span>
                </div>
                <div className="text-xs text-gray-300 mt-1">
                  {feature.description}
                </div>
                {/* Arrow */}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-800 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default RightSidebar 