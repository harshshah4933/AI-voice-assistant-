import weatherService from '../services/weatherService'
import webSearchService from '../services/webSearchService'
import reminderService from '../services/reminderService'
import musicService from '../services/musicService'
import aiService from '../services/aiService'

// Multi-language responses
const responses = {
  en: {
    greeting: 'Hello! How can I assist you today?',
    wakeWord: 'Hello! I\'m listening. How can I help you?',
    help: 'I can help you with music (Spotify, YouTube, Apple Music), translation, voice notes, tasks, reminders, timers, alarms, weather, search, calculations, jokes, and much more! Try saying "play pop music", "translate hello to Spanish", "set a reminder for tomorrow at 9 AM", or "what\'s the weather like"!',
    time: (time) => `The current time is ${time}`,
    date: (date) => `Today is ${date}`,
    weatherError: "Sorry, I couldn't get the weather information right now.",
    searchError: "Sorry, I couldn't perform the search right now.",
    calcError: "I'm sorry, I couldn't understand the calculation. Please try again.",
    calcHelp: "I can help with basic math. Try saying something like 'calculate 5 plus 3' or 'what is 10 times 2'",
    default: (command) => `I heard you say: "${command}". I can help with music, translation, tasks, voice notes, reminders, timers, alarms, weather, search, calculations, and more! Try saying "help" to see what I can do.`
  },
  hi: {
    greeting: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?',
    wakeWord: 'नमस्ते! मैं सुन रहा हूं। मैं आपकी कैसे मदद कर सकता हूं?',
    help: 'मैं आपकी मदद कर सकता हूं संगीत (Spotify, YouTube, Apple Music), अनुवाद, वॉइस नोट्स, कार्य, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना, चुटकुले और बहुत कुछ! "पॉप म्यूजिक बजाएं", "hello को Spanish में अनुवाद करें", "कल सुबह 9 बजे का रिमाइंडर सेट करें" या "मौसम कैसा है" कहने का प्रयास करें!',
    time: (time) => `वर्तमान समय ${time} है`,
    date: (date) => `आज ${date} है`,
    weatherError: "क्षमा करें, मैं अभी मौसम की जानकारी प्राप्त नहीं कर सका।",
    searchError: "क्षमा करें, मैं अभी खोज नहीं कर सका।",
    calcError: "क्षमा करें, मैं गणना को समझ नहीं सका। कृपया पुनः प्रयास करें।",
    calcHelp: "मैं बुनियादी गणित में मदद कर सकता हूं। '5 जमा 3 की गणना करें' या '10 गुणा 2 क्या है' जैसा कहने का प्रयास करें",
    default: (command) => `मैंने आपको कहते सुना: "${command}"। मैं संगीत, अनुवाद, कार्य, वॉइस नोट्स, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना और अधिक में मदद कर सकता हूं! देखें कि मैं क्या कर सकता हूं "मदद" कहने का प्रयास करें।`
  },
  gu: {
    greeting: 'નમસ્તે! હું તમારી કેવી રીતે મદદ કરી શકું?',
    wakeWord: 'નમસ્તે! હું સાંભળી રહ્યો છું. હું તમારી કેવી રીતે મદદ કરી શકું?',
    help: 'હું તમારી મદદ કરી શકું છું સંગીત (Spotify, YouTube, Apple Music), અનુવાદ, વૉઇસ નોંધો, કાર્યો, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી, ચુટકુલા અને વધુ! "પોપ મ્યુઝિક વગાડો", "hello ને Spanish માં અનુવાદ કરો", "કાલે સવારે 9 વાગ્યે રિમાઇન્ડર સેટ કરો" અથવા "હવામાન કેવું છે" કહેવાનો પ્રયાસ કરો!',
    time: (time) => `વર્તમાન સમય ${time} છે`,
    date: (date) => `આજે ${date} છે`,
    weatherError: "માફ કરશો, હું હવે હવામાનની માહિતી મેળવી શક્યો નથી.",
    searchError: "માફ કરશો, હું હવે શોધ કરી શક્યો નથી.",
    calcError: "માફ કરશો, હું ગણતરી સમજી શક્યો નથી. કૃપા કરીને ફરીથી પ્રયાસ કરો.",
    calcHelp: "હું મૂળભૂત ગણિતમાં મદદ કરી શકું છું. '5 વત્તા 3 ની ગણતરી કરો' અથવા '10 ગુણ્યા 2 શું છે' જેવું કહેવાનો પ્રયાસ કરો",
    default: (command) => `મેં તમને કહેતા સાંભળ્યા: "${command}". હું સંગીત, અનુવાદ, કાર્યો, વૉઇસ નોંધો, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી અને વધુમાં મદદ કરી શકું છું! જુઓ કે હું શું કરી શકું છું "મદદ" કહેવાનો પ્રયાસ કરો.`
  }
}

// Language detection function
const detectLanguage = (command) => {
  const lowerCommand = command.toLowerCase()
  
  // Hindi detection patterns
  const hindiPatterns = [
    /[अ-ह]/,
    /नमस्ते|कैसे|मदद|समय|तारीख|मौसम|गणना|खोज|संगीत|अनुवाद|कार्य|रिमाइंडर|टाइमर|अलार्म/
  ]
  
  // Gujarati detection patterns
  const gujaratiPatterns = [
    /[અ-હ]/,
    /નમસ્તે|કેવી|મદદ|સમય|તારીખ|હવામાન|ગણતરી|શોધ|સંગીત|અનુવાદ|કાર્ય|રિમાઇન્ડર|ટાઇમર|અલાર્મ/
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

  // Music functionality
  const musicCommand = musicService.extractMusicCommand(command)
  if (musicCommand) {
    if (musicCommand.type === 'website') {
      return await musicService.openMusicWebsite(musicCommand.website)
    } else if (musicCommand.type === 'genre') {
      const recommendations = musicService.getMusicRecommendations(musicCommand.genre)
      return `Great choice! Here are some ${musicCommand.genre} recommendations: ${recommendations.join(', ')}. You can say "open Spotify" or "search YouTube for ${musicCommand.genre}" to find more.`
    } else {
      return `I can help you find "${musicCommand.query}" music. Try saying "open Spotify" or "search YouTube for ${musicCommand.query}" to get started.`
    }
  }
  
  const youtubeCommand = musicService.extractYouTubeCommand(command)
  if (youtubeCommand) {
    return await musicService.searchYouTube(youtubeCommand.query)
  }
  
  const spotifyCommand = musicService.extractSpotifyCommand(command)
  if (spotifyCommand) {
    return await musicService.searchSpotify(spotifyCommand.query)
  }

  // AI & Translation functionality
  const translationCommand = aiService.extractTranslationCommand(command)
  if (translationCommand) {
    return await aiService.translateText(translationCommand.text, translationCommand.targetLanguage)
  }
  
  const voiceNoteCommand = aiService.extractVoiceNoteCommand(command)
  if (voiceNoteCommand) {
    return await aiService.createVoiceNote(voiceNoteCommand)
  }
  
  const taskCommand = aiService.extractTaskCommand(command)
  if (taskCommand) {
    return await aiService.createTask(taskCommand)
  }

  // Reminder functionality
  const reminderInfo = reminderService.extractReminderInfo(command)
  if (reminderInfo && reminderInfo.time) {
    return await reminderService.setReminder(reminderInfo.text, reminderInfo.time)
  }

  // Timer functionality
  const timerInfo = reminderService.extractTimerInfo(command)
  if (timerInfo && timerInfo.duration) {
    return await reminderService.setTimer(timerInfo.duration, timerInfo.label)
  }

  // Alarm functionality
  const alarmInfo = reminderService.extractAlarmInfo(command)
  if (alarmInfo && alarmInfo.time) {
    return await reminderService.setAlarm(alarmInfo.time, alarmInfo.label)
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

  // Music trivia and facts
  if (lowerCommand.includes('music trivia') || lowerCommand.includes('music fact')) {
    return musicService.getMusicTrivia()
  }

  // Music recommendations
  if (lowerCommand.includes('music recommendation') || lowerCommand.includes('song suggestion')) {
    const recommendations = musicService.getMusicRecommendations()
    return `Here are some music recommendations: ${recommendations.join(', ')}. You can say "open Spotify" or "search YouTube for music" to explore more.`
  }

  // Try AI service for intelligent responses
  const aiResponse = await aiService.getIntelligentResponse(command)
  if (aiResponse) {
    return aiResponse
  }

  return langResponses.default(command)
}
