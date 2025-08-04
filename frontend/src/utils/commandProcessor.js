import weatherService from '../services/weatherService'
import webSearchService from '../services/webSearchService'
import systemControlService from '../services/systemControlService'
import reminderService from '../services/reminderService'
import musicService from '../services/musicService'
import aiService from '../services/aiService'
import smartHomeService from '../services/smartHomeService'

// Multi-language responses
const responses = {
  en: {
    greeting: 'Hello! How can I assist you today?',
    wakeWord: 'Hello! I\'m listening. How can I help you?',
    help: 'I can help you with music (Spotify, YouTube, podcasts, radio), translation, voice notes, tasks, smart home control (lights, thermostat, security), system control, reminders, timers, alarms, weather, search, calculations, jokes, and much more! Try saying "play top hits on Spotify", "translate hello to Spanish", "turn on living room lights", or "activate movie mode"!',
    time: (time) => `The current time is ${time}`,
    date: (date) => `Today is ${date}`,
    weatherError: "Sorry, I couldn't get the weather information right now.",
    searchError: "Sorry, I couldn't perform the search right now.",
    calcError: "I'm sorry, I couldn't understand the calculation. Please try again.",
    calcHelp: "I can help with basic math. Try saying something like 'calculate 5 plus 3' or 'what is 10 times 2'",
    default: (command) => `I heard you say: "${command}". I can help with music, translation, smart home control, tasks, voice notes, system control, reminders, timers, alarms, weather, search, calculations, and more! Try saying "help" to see what I can do.`
  },
  hi: {
    greeting: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?',
    wakeWord: 'नमस्ते! मैं सुन रहा हूं। मैं आपकी कैसे मदद कर सकता हूं?',
    help: 'मैं आपकी मदद कर सकता हूं संगीत (Spotify, YouTube, पॉडकास्ट, रेडियो), अनुवाद, वॉइस नोट्स, कार्य, स्मार्ट होम कंट्रोल (लाइट्स, थर्मोस्टैट, सुरक्षा), सिस्टम कंट्रोल, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना, चुटकुले और बहुत कुछ! "Spotify पर टॉप हिट्स बजाएं", "hello को Spanish में अनुवाद करें", "लिविंग रूम की लाइट्स चालू करें" या "मूवी मोड सक्रिय करें" कहने का प्रयास करें!',
    time: (time) => `वर्तमान समय ${time} है`,
    date: (date) => `आज ${date} है`,
    weatherError: "क्षमा करें, मैं अभी मौसम की जानकारी प्राप्त नहीं कर सका।",
    searchError: "क्षमा करें, मैं अभी खोज नहीं कर सका।",
    calcError: "क्षमा करें, मैं गणना को समझ नहीं सका। कृपया पुनः प्रयास करें।",
    calcHelp: "मैं बुनियादी गणित में मदद कर सकता हूं। '5 जमा 3 की गणना करें' या '10 गुना 2 क्या है' जैसा कहने का प्रयास करें",
    default: (command) => `मैंने आपको कहते सुना: "${command}"। मैं संगीत, अनुवाद, स्मार्ट होम कंट्रोल, कार्य, वॉइस नोट्स, सिस्टम कंट्रोल, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना और अधिक में मदद कर सकता हूं! देखें कि मैं क्या कर सकता हूं "मदद" कहने का प्रयास करें।`
  },
  gu: {
    greeting: 'નમસ્તે! હું તમારી કેવી રીતે મદદ કરી શકું?',
    wakeWord: 'નમસ્તે! હું સાંભળી રહ્યો છું. હું તમારી કેવી રીતે મદદ કરી શકું?',
    help: 'હું તમારી મદદ કરી શકું છું સંગીત (Spotify, YouTube, પોડકાસ્ટ, રેડિયો), અનુવાદ, વૉઇસ નોંધો, કાર્યો, સ્માર્ટ હોમ કંટ્રોલ (લાઇટ્સ, થર્મોસ્ટેટ, સુરક્ષા), સિસ્ટમ કંટ્રોલ, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી, ચુટકુલા અને વધુ! "Spotify પર ટોપ હિટ્સ વગાડો", "hello ને Spanish માં અનુવાદ કરો", "લિવિંગ રૂમની લાઇટ્સ ચાલુ કરો" અથવા "મૂવી મોડ સક્રિય કરો" કહેવાનો પ્રયાસ કરો!',
    time: (time) => `વર્તમાન સમય ${time} છે`,
    date: (date) => `આજે ${date} છે`,
    weatherError: "માફ કરશો, હું હવે હવામાનની માહિતી મેળવી શક્યો નથી.",
    searchError: "માફ કરશો, હું હવે શોધ કરી શક્યો નથી.",
    calcError: "માફ કરશો, હું ગણતરી સમજી શક્યો નથી. કૃપા કરીને ફરીથી પ્રયાસ કરો.",
    calcHelp: "હું મૂળભૂત ગણિતમાં મદદ કરી શકું છું. '5 વત્તા 3 ની ગણતરી કરો' અથવા '10 ગુણ્યા 2 શું છે' જેવું કહેવાનો પ્રયાસ કરો",
    default: (command) => `મેં તમને કહેતા સાંભળ્યા: "${command}". હું સંગીત, અનુવાદ, સ્માર્ટ હોમ કંટ્રોલ, કાર્યો, વૉઇસ નોંધો, સિસ્ટમ કંટ્રોલ, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી અને વધુમાં મદદ કરી શકું છું! જુઓ કે હું શું કરી શકું છું "મદદ" કહેવાનો પ્રયાસ કરો.`
  }
}

// Language detection function
const detectLanguage = (command) => {
  const lowerCommand = command.toLowerCase()
  
  // Hindi detection patterns
  const hindiPatterns = [
    /[अ-ह]/,
    /नमस्ते|कैसे|मदद|समय|तारीख|मौसम|गणना|खोज|संगीत|अनुवाद|कार्य|लाइट्स|थर्मोस्टैट|सुरक्षा|रिमाइंडर|टाइमर|अलार्म/
  ]
  
  // Gujarati detection patterns
  const gujaratiPatterns = [
    /[અ-હ]/,
    /નમસ્તે|કેવી|મદદ|સમય|તારીખ|હવામાન|ગણતરી|શોધ|સંગીત|અનુવાદ|કાર્ય|લાઇટ્સ|થર્મોસ્ટેટ|સુરક્ષા|રિમાઇન્ડર|ટાઇમર|અલાર્મ/
  ]
  
  if (hindiPatterns.some(pattern => pattern.test(lowerCommand))) {
    return 'hi'
  } else if (gujaratiPatterns.some(pattern => pattern.test(lowerCommand))) {
    return 'gu'
  }
  
  return 'en'
}

export const processCommand = async (command) => {
  const lowerCommand = command.toLowerCase()
  const detectedLang = detectLanguage(command)
  const langResponses = responses[detectedLang] || responses.en

  // Wake word detection in multiple languages
  const wakeWords = {
    en: ['hey assistant', 'hello assistant', 'hi assistant'],
    hi: ['हे असिस्टेंट', 'नमस्ते असिस्टेंट', 'हाय असिस्टेंट'],
    gu: ['હે એસિસ્ટન્ટ', 'નમસ્તે એસિસ્ટન્ટ', 'હાય એસિસ્ટન્ટ']
  }
  
  const currentWakeWords = wakeWords[detectedLang] || wakeWords.en
  if (currentWakeWords.some(word => lowerCommand.includes(word))) {
    return langResponses.wakeWord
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
  if (lowerCommand.includes('weather') || lowerCommand.includes('temperature') || 
      lowerCommand.includes('मौसम') || lowerCommand.includes('હવામાન')) {
    try {
      const location = weatherService.extractLocation(command) || 'London'
      const weatherData = await weatherService.getWeather(location)
      return weatherService.formatWeatherResponse(weatherData, location)
    } catch (error) {
      return langResponses.weatherError
    }
  }

  // Web search functionality
  const searchQuery = webSearchService.extractSearchQuery(command)
  if (searchQuery) {
    try {
      const searchResults = await webSearchService.searchWeb(searchQuery)
      return webSearchService.formatSearchResponse(searchResults, searchQuery)
    } catch (error) {
      return langResponses.searchError
    }
  }
  
  // Calculator functionality
  if (lowerCommand.includes('calculate') || lowerCommand.includes('math') || 
      lowerCommand.includes('+') || lowerCommand.includes('-') || 
      lowerCommand.includes('*') || lowerCommand.includes('/') ||
      lowerCommand.includes('गणना') || lowerCommand.includes('ગણતરી')) {
    try {
      // Extract numbers and operations
      const numbers = command.match(/\d+/g)
      const operations = command.match(/(plus|minus|times|divided by|multiply|add|subtract|\+|\-|\*|\/|जमा|घटा|गुणा|भाग|વત્તા|બાદ|ગુણ્યા|ભાગ્યા)/gi)
      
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
          case 'जमा':
          case 'વત્તા':
            result = num1 + num2
            operationText = detectedLang === 'hi' ? 'जमा' : detectedLang === 'gu' ? 'વત્તા' : 'plus'
            break
          case 'minus':
          case 'subtract':
          case '-':
          case 'घटा':
          case 'બાદ':
            result = num1 - num2
            operationText = detectedLang === 'hi' ? 'घटा' : detectedLang === 'gu' ? 'બાદ' : 'minus'
            break
          case 'times':
          case 'multiply':
          case '*':
          case 'गुणा':
          case 'ગુણ્યા':
            result = num1 * num2
            operationText = detectedLang === 'hi' ? 'गुणा' : detectedLang === 'gu' ? 'ગુણ્યા' : 'times'
            break
          case 'divided by':
          case '/':
          case 'भाग':
          case 'ભાગ્યા':
            result = num1 / num2
            operationText = detectedLang === 'hi' ? 'भाग' : detectedLang === 'gu' ? 'ભાગ્યા' : 'divided by'
            break
          default:
            return "I can perform basic math operations: plus, minus, times, and divided by."
        }
        
        if (detectedLang === 'hi') {
          return `${num1} ${operationText} ${num2} का परिणाम ${result} है`
        } else if (detectedLang === 'gu') {
          return `${num1} ${operationText} ${num2} નો પરિણામ ${result} છે`
        } else {
          return `The result of ${num1} ${operationText} ${num2} is ${result}`
        }
      } else {
        return langResponses.calcHelp
      }
    } catch (error) {
      return langResponses.calcError
    }
  }
  
  // Time and date in multiple languages
  if (lowerCommand.includes('time') || lowerCommand.includes('समय') || lowerCommand.includes('સમય') || 
      lowerCommand.includes('what time') || lowerCommand.includes('क्या समय') || lowerCommand.includes('કયો સમય')) {
    return langResponses.time(new Date().toLocaleTimeString())
  }
  
  if (lowerCommand.includes('date') || lowerCommand.includes('तारीख') || lowerCommand.includes('તારીખ') || 
      lowerCommand.includes('what day') || lowerCommand.includes('क्या दिन') || lowerCommand.includes('કયો દિવસ')) {
    return langResponses.date(new Date().toLocaleDateString())
  }
  
  // Greetings in multiple languages
  if (lowerCommand.includes('hello') || lowerCommand.includes('hi') || 
      lowerCommand.includes('नमस्ते') || lowerCommand.includes('નમસ્તે')) {
    return langResponses.greeting
  }
  
  // Help command in multiple languages
  if (lowerCommand.includes('help') || lowerCommand.includes('मदद') || lowerCommand.includes('મદદ') || 
      lowerCommand.includes('what can you do') || lowerCommand.includes('क्या कर सकते') || lowerCommand.includes('શું કરી શકે')) {
    return langResponses.help
  }

  // Try AI service for intelligent responses
  const aiResponse = await aiService.getIntelligentResponse(command)
  if (aiResponse) {
    return aiResponse
  }

    return langResponses.default(command)
} 