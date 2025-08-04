import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Bell, Clock, Plus, Trash2 } from 'lucide-react'

const AlarmModal = ({ isOpen, onClose }) => {
  const [alarms, setAlarms] = useState([
    { id: 1, time: '07:00', label: 'Morning Alarm', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
    { id: 2, time: '22:00', label: 'Bedtime', enabled: false, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
  ])
  const [newAlarm, setNewAlarm] = useState({ time: '08:00', label: '', enabled: true, days: [] })

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const addAlarm = () => {
    if (newAlarm.label.trim()) {
      setAlarms([...alarms, { ...newAlarm, id: Date.now() }])
      setNewAlarm({ time: '08:00', label: '', enabled: true, days: [] })
    }
  }

  const toggleAlarm = (id) => {
    setAlarms(alarms.map(alarm => 
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ))
  }

  const deleteAlarm = (id) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id))
  }

  const toggleDay = (day) => {
    setNewAlarm(prev => ({
      ...prev,
      days: prev.days.includes(day) 
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }))
  }

  if (!isOpen) return null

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
        className="glass-effect rounded-3xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Alarms</h2>
              <p className="text-sm text-gray-300">Manage your alarms</p>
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

        {/* Add New Alarm */}
        <div className="bg-white/5 rounded-xl p-4 mb-6">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add New Alarm
          </h3>
          
          <div className="space-y-3">
            <div className="flex space-x-2">
              <input
                type="time"
                value={newAlarm.time}
                onChange={(e) => setNewAlarm({ ...newAlarm, time: e.target.value })}
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="text"
                placeholder="Alarm label"
                value={newAlarm.label}
                onChange={(e) => setNewAlarm({ ...newAlarm, label: e.target.value })}
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            
            {/* Days of Week */}
            <div className="flex flex-wrap gap-1">
              {daysOfWeek.map(day => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-2 py-1 rounded text-xs transition-colors ${
                    newAlarm.days.includes(day)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addAlarm}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition-colors"
            >
              Add Alarm
            </motion.button>
          </div>
        </div>

        {/* Existing Alarms */}
        <div className="space-y-3">
          <h3 className="text-white font-medium">Your Alarms</h3>
          {alarms.map(alarm => (
            <motion.div
              key={alarm.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-white font-medium">{alarm.time}</span>
                </div>
                <div>
                  <p className="text-white text-sm">{alarm.label}</p>
                  <p className="text-gray-400 text-xs">{alarm.days.join(', ')}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleAlarm(alarm.id)}
                  className={`w-10 h-6 rounded-full transition-colors ${
                    alarm.enabled ? 'bg-red-500' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    alarm.enabled ? 'transform translate-x-5' : 'transform translate-x-1'
                  }`} />
                </button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteAlarm(alarm.id)}
                  className="p-1 text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
          
          {alarms.length === 0 && (
            <div className="text-center py-8">
              <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No alarms set</p>
              <p className="text-gray-500 text-sm">Add your first alarm above</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AlarmModal 