// Real working reminder service with browser notifications and localStorage
class ReminderService {
  constructor() {
    this.reminders = this.loadFromStorage('reminders', [])
    this.timers = this.loadFromStorage('timers', [])
    this.alarms = this.loadFromStorage('alarms', [])
    this.activeTimers = new Map()
    this.nextId = Math.max(0, ...this.reminders.map(r => r.id), ...this.timers.map(t => t.id), ...this.alarms.map(a => a.id)) + 1
    
    // Request notification permission on initialization
    this.requestNotificationPermission()
    
    // Check for expired reminders and alarms
    this.checkExpiredItems()
    
    // Start checking for due items
    setInterval(() => this.checkDueItems(), 1000)
  }

  async requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        const permission = await Notification.requestPermission()
        console.log('Notification permission:', permission)
      } catch (error) {
        console.error('Error requesting notification permission:', error)
      }
    }
  }

  // Save data to localStorage
  saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  // Load data from localStorage
  loadFromStorage(key, defaultValue) {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : defaultValue
    } catch (error) {
      console.error('Error loading from localStorage:', error)
      return defaultValue
    }
  }

  // Set a reminder
  async setReminder(text, time) {
    try {
    const reminder = {
      id: this.nextId++,
      text: text,
        time: new Date(time).toISOString(),
        completed: false,
        createdAt: new Date().toISOString(),
        type: 'reminder'
    }
    
    this.reminders.push(reminder)
      this.saveToStorage('reminders', this.reminders)
      
      // Schedule the reminder
      this.scheduleReminder(reminder)
      
      return `Reminder set for "${text}" at ${new Date(time).toLocaleString()}`
    } catch (error) {
      console.error('Error setting reminder:', error)
      return "Sorry, I couldn't set that reminder. Please try again."
    }
  }

  // Set a timer
  async setTimer(duration, label = 'Timer') {
    try {
    const timer = {
      id: this.nextId++,
      label: label,
        duration: duration, // in seconds
        remaining: duration,
        startTime: new Date().toISOString(),
        isRunning: false,
        type: 'timer'
    }
    
    this.timers.push(timer)
      this.saveToStorage('timers', this.timers)
      
      return `Timer set for ${duration} seconds: ${label}`
    } catch (error) {
      console.error('Error setting timer:', error)
      return "Sorry, I couldn't set that timer. Please try again."
    }
  }

  // Set an alarm
  async setAlarm(time, label = 'Alarm') {
    try {
    const alarm = {
      id: this.nextId++,
      label: label,
        time: new Date(time).toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        type: 'alarm'
    }
    
    this.alarms.push(alarm)
      this.saveToStorage('alarms', this.alarms)
      
      // Schedule the alarm
      this.scheduleAlarm(alarm)
      
      return `Alarm set for "${label}" at ${new Date(time).toLocaleString()}`
    } catch (error) {
      console.error('Error setting alarm:', error)
      return "Sorry, I couldn't set that alarm. Please try again."
    }
  }

  // Start a timer
  startTimer(timerId) {
    const timer = this.timers.find(t => t.id === timerId)
    if (timer && !timer.isRunning) {
      timer.isRunning = true
      timer.startTime = new Date().toISOString()
      timer.remaining = timer.duration
      
      this.saveToStorage('timers', this.timers)
      
      // Start the countdown
      const interval = setInterval(() => {
        timer.remaining--
        this.saveToStorage('timers', this.timers)
        
        if (timer.remaining <= 0) {
          clearInterval(interval)
          this.completeTimer(timer)
        }
      }, 1000)
      
      this.activeTimers.set(timerId, interval)
      
      return `Timer "${timer.label}" started`
    }
    return "Timer not found or already running"
  }

  // Pause a timer
  pauseTimer(timerId) {
    const timer = this.timers.find(t => t.id === timerId)
    if (timer && timer.isRunning) {
      timer.isRunning = false
      const interval = this.activeTimers.get(timerId)
      if (interval) {
        clearInterval(interval)
        this.activeTimers.delete(timerId)
      }
      
      this.saveToStorage('timers', this.timers)
      return `Timer "${timer.label}" paused`
    }
    return "Timer not found or not running"
  }

  // Reset a timer
  resetTimer(timerId) {
    const timer = this.timers.find(t => t.id === timerId)
    if (timer) {
      timer.remaining = timer.duration
      timer.isRunning = false
      
      const interval = this.activeTimers.get(timerId)
      if (interval) {
        clearInterval(interval)
        this.activeTimers.delete(timerId)
      }
      
      this.saveToStorage('timers', this.timers)
      return `Timer "${timer.label}" reset`
    }
    return "Timer not found"
  }

  // Complete a timer
  completeTimer(timer) {
    timer.isRunning = false
    timer.remaining = 0
    timer.completed = true
    
    this.saveToStorage('timers', this.timers)
    
    // Show notification
    this.showNotification('Timer Complete', timer.label)
    
    // Remove from active timers
    const interval = this.activeTimers.get(timer.id)
    if (interval) {
      clearInterval(interval)
      this.activeTimers.delete(timer.id)
    }
  }

  // Schedule a reminder
  scheduleReminder(reminder) {
    const delay = new Date(reminder.time).getTime() - Date.now()
    
    if (delay > 0) {
      setTimeout(() => {
        this.showNotification('Reminder', reminder.text)
        reminder.completed = true
        this.saveToStorage('reminders', this.reminders)
      }, delay)
    }
  }

  // Schedule an alarm
  scheduleAlarm(alarm) {
    const delay = new Date(alarm.time).getTime() - Date.now()
    
    if (delay > 0) {
      setTimeout(() => {
        this.showNotification('Alarm', alarm.label)
        alarm.isActive = false
        this.saveToStorage('alarms', this.alarms)
      }, delay)
    }
  }

  // Show browser notification
  showNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        const notification = new Notification(title, {
          body: body,
          icon: '/icon.png',
          requireInteraction: true,
          tag: 'voice-assistant'
        })
        
        // Auto-close after 10 seconds
        setTimeout(() => {
          notification.close()
        }, 10000)
        
        // Play notification sound if possible
        this.playNotificationSound()
      } catch (error) {
        console.error('Error showing notification:', error)
      }
    } else {
      // Fallback: show alert
      alert(`${title}: ${body}`)
    }
  }

  // Play notification sound
  playNotificationSound() {
    try {
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT')
      audio.volume = 0.3
      audio.play().catch(() => {}) // Ignore errors
    } catch (error) {
      // Ignore audio errors
    }
  }

  // Check for expired items
  checkExpiredItems() {
      const now = new Date()
    
    // Check expired reminders
    this.reminders.forEach(reminder => {
      if (!reminder.completed && new Date(reminder.time) < now) {
        reminder.completed = true
        this.showNotification('Missed Reminder', reminder.text)
      }
    })
    
    // Check expired alarms
    this.alarms.forEach(alarm => {
      if (alarm.isActive && new Date(alarm.time) < now) {
        alarm.isActive = false
        this.showNotification('Missed Alarm', alarm.label)
      }
    })
    
    this.saveToStorage('reminders', this.reminders)
    this.saveToStorage('alarms', this.alarms)
  }

  // Check for due items
  checkDueItems() {
    const now = new Date()
    
    // Check due reminders
    this.reminders.forEach(reminder => {
      if (!reminder.completed && !reminder.notified) {
        const reminderTime = new Date(reminder.time)
        if (reminderTime <= now) {
          reminder.notified = true
          this.showNotification('Reminder', reminder.text)
        }
      }
    })
    
    // Check due alarms
    this.alarms.forEach(alarm => {
      if (alarm.isActive && !alarm.notified) {
        const alarmTime = new Date(alarm.time)
        if (alarmTime <= now) {
          alarm.notified = true
          this.showNotification('Alarm', alarm.label)
        }
      }
    })
  }

  // Extract reminder information from voice command
  extractReminderInfo(command) {
    const patterns = [
      /remind me (?:to )?(.+) (?:at|on|in) (.+)/i,
      /set reminder (?:for )?(.+) (?:at|on|in) (.+)/i,
      /reminder (?:for )?(.+) (?:at|on|in) (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const text = match[1].trim()
        const timeStr = match[2].trim()
        const time = this.parseTimeString(timeStr)
        
        if (time) {
          return { text, time }
        }
      }
    }
    
    return null
  }

  // Extract timer information from voice command
  extractTimerInfo(command) {
    const patterns = [
      /set timer (?:for )?(\d+) (?:seconds?|minutes?|hours?)(?:\s+(.+))?/i,
      /timer (?:for )?(\d+) (?:seconds?|minutes?|hours?)(?:\s+(.+))?/i,
      /start timer (?:for )?(\d+) (?:seconds?|minutes?|hours?)(?:\s+(.+))?/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const duration = this.parseDuration(match[1], command)
        const label = match[2] || 'Timer'
        
        if (duration > 0) {
          return { duration, label }
        }
      }
    }
    
    return null
  }

  // Extract alarm information from voice command
  extractAlarmInfo(command) {
    const patterns = [
      /set alarm (?:for )?(.+) (?:at|on) (.+)/i,
      /alarm (?:for )?(.+) (?:at|on) (.+)/i,
      /wake me up (?:at|on) (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const label = match[1] || 'Wake up'
        const timeStr = match[2] || match[1]
        const time = this.parseTimeString(timeStr)
        
        if (time) {
          return { time, label }
        }
      }
    }
    
    return null
  }

  // Parse time string (e.g., "tomorrow at 9 AM", "in 30 minutes")
  parseTimeString(timeStr) {
    const lowerTimeStr = timeStr.toLowerCase()
    const now = new Date()
    
    // Handle "in X minutes/hours"
    const inPattern = /in (\d+) (minutes?|hours?)/i
    const inMatch = timeStr.match(inPattern)
    if (inMatch) {
      const amount = parseInt(inMatch[1])
      const unit = inMatch[2].startsWith('hour') ? 'hour' : 'minute'
      
      if (unit === 'hour') {
        return new Date(now.getTime() + amount * 60 * 60 * 1000)
      } else {
        return new Date(now.getTime() + amount * 60 * 1000)
      }
    }
    
    // Handle "tomorrow at X"
    if (lowerTimeStr.includes('tomorrow')) {
      const timeMatch = timeStr.match(/(\d{1,2}):?(\d{2})?\s*(am|pm)?/i)
      if (timeMatch) {
        let hours = parseInt(timeMatch[1])
        const minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0
        const period = timeMatch[3]?.toLowerCase()
        
        if (period === 'pm' && hours !== 12) hours += 12
        if (period === 'am' && hours === 12) hours = 0
        
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
        tomorrow.setHours(hours, minutes, 0, 0)
        return tomorrow
      }
    }
    
    // Handle "at X AM/PM"
    const timeMatch = timeStr.match(/(\d{1,2}):?(\d{2})?\s*(am|pm)/i)
    if (timeMatch) {
      let hours = parseInt(timeMatch[1])
      const minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0
      const period = timeMatch[3].toLowerCase()
      
      if (period === 'pm' && hours !== 12) hours += 12
      if (period === 'am' && hours === 12) hours = 0
      
      const today = new Date()
      today.setHours(hours, minutes, 0, 0)
      
      // If time has passed today, set for tomorrow
      if (today < now) {
        today.setDate(today.getDate() + 1)
      }
      
      return today
    }
    
    return null
  }

  // Parse duration from command
  parseDuration(amount, command) {
    const lowerCommand = command.toLowerCase()
    const num = parseInt(amount)
    
    if (lowerCommand.includes('hour')) {
      return num * 60 * 60
    } else if (lowerCommand.includes('minute')) {
      return num * 60
    } else {
      return num // Default to seconds
    }
  }

  // Get all reminders
  getReminders() {
    return this.reminders.filter(r => !r.completed)
  }

  // Get all timers
  getTimers() {
    return this.timers
  }

  // Get all alarms
  getAlarms() {
    return this.alarms.filter(a => a.isActive)
  }

  // Delete a reminder
  deleteReminder(id) {
    const index = this.reminders.findIndex(r => r.id === id)
    if (index !== -1) {
      this.reminders.splice(index, 1)
      this.saveToStorage('reminders', this.reminders)
      return true
    }
    return false
  }

  // Delete a timer
  deleteTimer(id) {
    const index = this.timers.findIndex(t => t.id === id)
    if (index !== -1) {
      const timer = this.timers[index]
      
      // Stop if running
      if (timer.isRunning) {
        const interval = this.activeTimers.get(id)
        if (interval) {
          clearInterval(interval)
          this.activeTimers.delete(id)
        }
      }
      
      this.timers.splice(index, 1)
      this.saveToStorage('timers', this.timers)
      return true
    }
    return false
  }

  // Delete an alarm
  deleteAlarm(id) {
    const index = this.alarms.findIndex(a => a.id === id)
    if (index !== -1) {
      this.alarms.splice(index, 1)
      this.saveToStorage('alarms', this.alarms)
      return true
    }
    return false
  }

  // Clear all data
  clearAll() {
    this.reminders = []
    this.timers = []
    this.alarms = []
    
    // Stop all active timers
    this.activeTimers.forEach(interval => clearInterval(interval))
    this.activeTimers.clear()
    
    this.saveToStorage('reminders', this.reminders)
    this.saveToStorage('timers', this.timers)
    this.saveToStorage('alarms', this.alarms)
    
    return "All reminders, timers, and alarms have been cleared"
  }
}

export default new ReminderService() 