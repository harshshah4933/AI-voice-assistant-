// Reminder service for alarms, timers, and reminders
class ReminderService {
  constructor() {
    this.reminders = []
    this.timers = []
    this.alarms = []
    this.nextId = 1
  }

  async setReminder(text, time) {
    const reminder = {
      id: this.nextId++,
      text: text,
      time: time,
      createdAt: new Date(),
      completed: false
    }
    
    this.reminders.push(reminder)
    
    // Set timeout for reminder
    const timeUntilReminder = time.getTime() - Date.now()
    if (timeUntilReminder > 0) {
      setTimeout(() => {
        this.triggerReminder(reminder)
      }, timeUntilReminder)
    }
    
    return `Reminder set for ${time.toLocaleString()}: ${text}`
  }

  async setTimer(duration, label = 'Timer') {
    const timer = {
      id: this.nextId++,
      label: label,
      duration: duration,
      startTime: new Date(),
      endTime: new Date(Date.now() + duration * 1000),
      completed: false
    }
    
    this.timers.push(timer)
    
    // Set timeout for timer
    setTimeout(() => {
      this.triggerTimer(timer)
    }, duration * 1000)
    
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60
    return `Timer set for ${minutes}m ${seconds}s: ${label}`
  }

  async setAlarm(time, label = 'Alarm') {
    const alarm = {
      id: this.nextId++,
      label: label,
      time: time,
      createdAt: new Date(),
      completed: false
    }
    
    this.alarms.push(alarm)
    
    // Set timeout for alarm
    const timeUntilAlarm = time.getTime() - Date.now()
    if (timeUntilAlarm > 0) {
      setTimeout(() => {
        this.triggerAlarm(alarm)
      }, timeUntilAlarm)
    }
    
    return `Alarm set for ${time.toLocaleTimeString()}: ${label}`
  }

  triggerReminder(reminder) {
    reminder.completed = true
    // In a real app, you would show a notification
    console.log(`REMINDER: ${reminder.text}`)
    
    // Speak the reminder
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`Reminder: ${reminder.text}`)
      speechSynthesis.speak(utterance)
    }
  }

  triggerTimer(timer) {
    timer.completed = true
    console.log(`TIMER: ${timer.label} is complete!`)
    
    // Speak the timer completion
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`Timer complete: ${timer.label}`)
      speechSynthesis.speak(utterance)
    }
  }

  triggerAlarm(alarm) {
    alarm.completed = true
    console.log(`ALARM: ${alarm.label} is ringing!`)
    
    // Speak the alarm
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`Alarm: ${alarm.label}`)
      speechSynthesis.speak(utterance)
    }
  }

  getActiveReminders() {
    return this.reminders.filter(r => !r.completed)
  }

  getActiveTimers() {
    return this.timers.filter(t => !t.completed)
  }

  getActiveAlarms() {
    return this.alarms.filter(a => !a.completed)
  }

  parseTimeInput(input) {
    // Parse time inputs like "5 minutes", "2 hours", "10:30 AM", etc.
    const lowerInput = input.toLowerCase()
    
    // Parse relative time
    const minuteMatch = lowerInput.match(/(\d+)\s*minute?s?/)
    if (minuteMatch) {
      const minutes = parseInt(minuteMatch[1])
      return new Date(Date.now() + minutes * 60 * 1000)
    }
    
    const hourMatch = lowerInput.match(/(\d+)\s*hour?s?/)
    if (hourMatch) {
      const hours = parseInt(hourMatch[1])
      return new Date(Date.now() + hours * 60 * 60 * 1000)
    }
    
    // Parse absolute time (simple format)
    const timeMatch = lowerInput.match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i)
    if (timeMatch) {
      let hours = parseInt(timeMatch[1])
      const minutes = parseInt(timeMatch[2])
      const period = timeMatch[3]?.toLowerCase()
      
      if (period === 'pm' && hours !== 12) hours += 12
      if (period === 'am' && hours === 12) hours = 0
      
      const now = new Date()
      const targetTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes)
      
      // If the time has passed today, set it for tomorrow
      if (targetTime <= now) {
        targetTime.setDate(targetTime.getDate() + 1)
      }
      
      return targetTime
    }
    
    return null
  }

  parseDurationInput(input) {
    const lowerInput = input.toLowerCase()
    
    const minuteMatch = lowerInput.match(/(\d+)\s*minute?s?/)
    if (minuteMatch) {
      return parseInt(minuteMatch[1]) * 60
    }
    
    const secondMatch = lowerInput.match(/(\d+)\s*second?s?/)
    if (secondMatch) {
      return parseInt(secondMatch[1])
    }
    
    const hourMatch = lowerInput.match(/(\d+)\s*hour?s?/)
    if (hourMatch) {
      return parseInt(hourMatch[1]) * 60 * 60
    }
    
    return null
  }

  extractReminderInfo(command) {
    const patterns = [
      /remind me to (.+) in (.+)/i,
      /set reminder (.+) for (.+)/i,
      /reminder (.+) at (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          text: match[1].trim(),
          time: this.parseTimeInput(match[2])
        }
      }
    }
    
    return null
  }

  extractTimerInfo(command) {
    const patterns = [
      /set timer for (.+)/i,
      /timer (.+)/i,
      /countdown (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const duration = this.parseDurationInput(match[1])
        if (duration) {
          return {
            duration: duration,
            label: `Timer for ${match[1]}`
          }
        }
      }
    }
    
    return null
  }

  extractAlarmInfo(command) {
    const patterns = [
      /set alarm for (.+)/i,
      /alarm (.+)/i,
      /wake me up at (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const time = this.parseTimeInput(match[1])
        if (time) {
          return {
            time: time,
            label: `Alarm for ${match[1]}`
          }
        }
      }
    }
    
    return null
  }
}

export default new ReminderService() 