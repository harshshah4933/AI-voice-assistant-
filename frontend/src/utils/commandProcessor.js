import weatherService from '../services/weatherService'
import webSearchService from '../services/webSearchService'
import systemControlService from '../services/systemControlService'
import reminderService from '../services/reminderService'
import musicService from '../services/musicService'
import aiService from '../services/aiService'
import smartHomeService from '../services/smartHomeService'

export const processCommand = async (command) => {
  const lowerCommand = command.toLowerCase()

  // Wake word detection
  if (lowerCommand.includes('hey assistant') || lowerCommand.includes('hello assistant')) {
    return 'Hello! I\'m listening. How can I help you?'
  }

  // Music & Entertainment functionality
  const musicCommand = musicService.extractMusicCommand(command)
  if (musicCommand) {
    return await musicService.playMusic(musicCommand)
  }
  
  const youtubeCommand = musicService.extractYouTubeCommand(command)
  if (youtubeCommand) {
    return await musicService.playYouTube(youtubeCommand)
  }
  
  const podcastCommand = musicService.extractPodcastCommand(command)
  if (podcastCommand) {
    return await musicService.playPodcast(podcastCommand)
  }
  
  const radioCommand = musicService.extractRadioCommand(command)
  if (radioCommand) {
    return await musicService.playRadio(radioCommand)
  }

  // AI & Translation functionality
  const translationCommand = aiService.extractTranslationCommand(command)
  if (translationCommand) {
    return await aiService.translateText(translationCommand)
  }
  
  const voiceNoteCommand = aiService.extractVoiceNoteCommand(command)
  if (voiceNoteCommand) {
    return await aiService.createVoiceNote(voiceNoteCommand)
  }
  
  const taskCommand = aiService.extractTaskCommand(command)
  if (taskCommand) {
    return await aiService.createTask(taskCommand)
  }

  // Smart Home functionality
  const lightCommand = smartHomeService.extractLightCommand(command)
  if (lightCommand) {
    return await smartHomeService.controlLights(lightCommand)
  }
  
  const thermostatCommand = smartHomeService.extractThermostatCommand(command)
  if (thermostatCommand) {
    return await smartHomeService.controlThermostat(thermostatCommand)
  }
  
  const securityCommand = smartHomeService.extractSecurityCommand(command)
  if (securityCommand) {
    return await smartHomeService.controlSecurity(securityCommand)
  }
  
  const sceneCommand = smartHomeService.extractSceneCommand(command)
  if (sceneCommand) {
    return await smartHomeService.activateScene(sceneCommand)
  }

  // System control - Open apps/websites
  const appName = systemControlService.extractAppName(command)
  if (appName) {
    return await systemControlService.openApp(appName)
  }

  // System control - System commands
  const systemCommand = systemControlService.extractSystemCommand(command)
  if (systemCommand) {
    return await systemControlService.executeSystemCommand(systemCommand)
  }

  // Reminder functionality
  const reminderInfo = reminderService.extractReminderInfo(command)
  if (reminderInfo && reminderInfo.time) {
    return await reminderService.setReminder(reminderInfo)
  }

  // Timer functionality
  const timerInfo = reminderService.extractTimerInfo(command)
  if (timerInfo && timerInfo.duration) {
    return await reminderService.setTimer(timerInfo)
  }

  // Alarm functionality
  const alarmInfo = reminderService.extractAlarmInfo(command)
  if (alarmInfo && alarmInfo.time) {
    return await reminderService.setAlarm(alarmInfo)
  }

  // Weather functionality
  if (lowerCommand.includes('weather') || lowerCommand.includes('temperature')) {
    try {
      const location = weatherService.extractLocation(command) || 'London'
      const weatherData = await weatherService.getWeather(location)
      return weatherService.formatWeatherResponse(weatherData, location)
    } catch (error) {
      return "Sorry, I couldn't get the weather information right now."
    }
  }

  // Web search functionality
  const searchQuery = webSearchService.extractSearchQuery(command)
  if (searchQuery) {
    try {
      const searchResults = await webSearchService.searchWeb(searchQuery)
      return webSearchService.formatSearchResponse(searchResults, searchQuery)
    } catch (error) {
      return "Sorry, I couldn't perform the search right now."
    }
  }
  
  // Calculator functionality
  if (lowerCommand.includes('calculate') || lowerCommand.includes('math') || lowerCommand.includes('+') || lowerCommand.includes('-') || lowerCommand.includes('*') || lowerCommand.includes('/')) {
    try {
      // Extract numbers and operations
      const numbers = command.match(/\d+/g)
      const operations = command.match(/(plus|minus|times|divided by|multiply|add|subtract|\+|\-|\*|\/)/gi)
      
      if (numbers && numbers.length >= 2 && operations) {
        const num1 = parseInt(numbers[0])
        const num2 = parseInt(numbers[1])
        const op = operations[0].toLowerCase()
        
        let result
        let operationText
        
        switch (op) {
          case 'plus':
          case 'add':
          case '+':
            result = num1 + num2
            operationText = 'plus'
            break
          case 'minus':
          case 'subtract':
          case '-':
            result = num1 - num2
            operationText = 'minus'
            break
          case 'times':
          case 'multiply':
          case '*':
            result = num1 * num2
            operationText = 'times'
            break
          case 'divided by':
          case '/':
            result = num1 / num2
            operationText = 'divided by'
            break
          default:
            return "I can perform basic math operations: plus, minus, times, and divided by."
        }
        
        return `The result of ${num1} ${operationText} ${num2} is ${result}`
      } else {
        return "I can help with basic math. Try saying something like 'calculate 5 plus 3' or 'what is 10 times 2'"
      }
    } catch (error) {
      return "I'm sorry, I couldn't understand the calculation. Please try again."
    }
  }
  
  if (lowerCommand.includes('time') || lowerCommand.includes('what time')) {
    return `The current time is ${new Date().toLocaleTimeString()}`
  }
  
  if (lowerCommand.includes('date') || lowerCommand.includes('what day')) {
    return `Today is ${new Date().toLocaleDateString()}`
  }
  
  if (lowerCommand.includes('joke') || lowerCommand.includes('funny')) {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the scarecrow win an award? Because he was outstanding in his field!",
      "What do you call a fake noodle? An impasta!",
      "Why don't eggs tell jokes? They'd crack each other up!",
      "What do you call a bear with no teeth? A gummy bear!"
    ]
    return jokes[Math.floor(Math.random() * jokes.length)]
  }
  
  if (lowerCommand.includes('hello') || lowerCommand.includes('hi')) {
    return 'Hello! How can I assist you today?'
  }
  
  if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
    return 'I can help you with music (Spotify, YouTube, podcasts, radio), translation, voice notes, tasks, smart home control (lights, thermostat, security), system control, reminders, timers, alarms, weather, search, calculations, jokes, and much more! Try saying "play top hits on Spotify", "translate hello to Spanish", "turn on living room lights", or "activate movie mode"!'
  }

  // Try AI service for intelligent responses
  const aiResponse = await aiService.getIntelligentResponse(command)
  if (aiResponse) {
    return aiResponse
  }

  return `I heard you say: "${command}". I can help with music, translation, smart home control, tasks, voice notes, system control, reminders, timers, alarms, weather, search, calculations, and more! Try saying "help" to see what I can do.`
} 