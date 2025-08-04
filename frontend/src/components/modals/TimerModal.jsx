import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Timer, Play, Pause, RotateCcw, Plus, Trash2 } from 'lucide-react'

const TimerModal = ({ isOpen, onClose }) => {
  const [timers, setTimers] = useState([
    { id: 1, name: 'Work Break', duration: 300, remaining: 300, isRunning: false, isCompleted: false },
    { id: 2, name: 'Cooking Timer', duration: 600, remaining: 600, isRunning: false, isCompleted: false }
  ])
  const [newTimer, setNewTimer] = useState({ name: '', minutes: 5, seconds: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prevTimers => 
        prevTimers.map(timer => {
          if (timer.isRunning && timer.remaining > 0) {
            const newRemaining = timer.remaining - 1
            return {
              ...timer,
              remaining: newRemaining,
              isCompleted: newRemaining === 0
            }
          }
          return timer
        })
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const addTimer = () => {
    if (newTimer.name.trim()) {
      const duration = newTimer.minutes * 60 + newTimer.seconds
      setTimers([...timers, { 
        id: Date.now(), 
        name: newTimer.name, 
        duration, 
        remaining: duration, 
        isRunning: false, 
        isCompleted: false 
      }])
      setNewTimer({ name: '', minutes: 5, seconds: 0 })
    }
  }

  const toggleTimer = (id) => {
    setTimers(timers.map(timer => 
      timer.id === id ? { ...timer, isRunning: !timer.isRunning } : timer
    ))
  }

  const resetTimer = (id) => {
    setTimers(timers.map(timer => 
      timer.id === id ? { ...timer, remaining: timer.duration, isRunning: false, isCompleted: false } : timer
    ))
  }

  const deleteTimer = (id) => {
    setTimers(timers.filter(timer => timer.id !== id))
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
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
            <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Timer className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Timers</h2>
              <p className="text-sm text-gray-300">Manage countdown timers</p>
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

        {/* Add New Timer */}
        <div className="bg-white/5 rounded-xl p-4 mb-6">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add New Timer
          </h3>
          
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Timer name"
              value={newTimer.name}
              onChange={(e) => setNewTimer({ ...newTimer, name: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            
            <div className="flex space-x-2">
              <div className="flex-1">
                <label className="text-gray-300 text-sm">Minutes</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={newTimer.minutes}
                  onChange={(e) => setNewTimer({ ...newTimer, minutes: parseInt(e.target.value) || 0 })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex-1">
                <label className="text-gray-300 text-sm">Seconds</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={newTimer.seconds}
                  onChange={(e) => setNewTimer({ ...newTimer, seconds: parseInt(e.target.value) || 0 })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addTimer}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium transition-colors"
            >
              Add Timer
            </motion.button>
          </div>
        </div>

        {/* Existing Timers */}
        <div className="space-y-3">
          <h3 className="text-white font-medium">Your Timers</h3>
          {timers.map(timer => (
            <motion.div
              key={timer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-white/5 rounded-xl p-4 ${
                timer.isCompleted ? 'border-2 border-green-500/50' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Timer className="w-4 h-4 text-gray-400" />
                  <span className="text-white font-medium">{timer.name}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteTimer(timer.id)}
                  className="p-1 text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              </div>
              
              <div className="text-center mb-3">
                <div className={`text-3xl font-mono font-bold ${
                  timer.isCompleted ? 'text-green-400' : 'text-white'
                }`}>
                  {formatTime(timer.remaining)}
                </div>
                {timer.isCompleted && (
                  <p className="text-green-400 text-sm mt-1">Timer completed!</p>
                )}
              </div>
              
              <div className="flex justify-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleTimer(timer.id)}
                  disabled={timer.isCompleted}
                  className={`p-2 rounded-lg transition-colors ${
                    timer.isCompleted 
                      ? 'bg-gray-600 cursor-not-allowed' 
                      : timer.isRunning 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {timer.isRunning ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white" />
                  )}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => resetTimer(timer.id)}
                  className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </motion.div>
          ))}
          
          {timers.length === 0 && (
            <div className="text-center py-8">
              <Timer className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No timers set</p>
              <p className="text-gray-500 text-sm">Add your first timer above</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default TimerModal 