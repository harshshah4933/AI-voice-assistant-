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
    help: 'I can help you with music (Spotify, YouTube, Apple Music), translation, voice notes, tasks, reminders, timers, alarms, weather, search, calculations, jokes, opening apps and websites, ChatGPT search, Google Translate, and much more! Try saying "play pop music", "translate hello to Spanish", "set a reminder for tomorrow at 9 AM", "what\'s the weather like", "open YouTube", "ask ChatGPT about artificial intelligence", or "translate hello to French"!',
    time: (time) => `The current time is ${time}`,
    date: (date) => `Today is ${date}`,
    weatherError: "Sorry, I couldn't get the weather information right now.",
    searchError: "Sorry, I couldn't perform the search right now.",
    calcError: "I'm sorry, I couldn't understand the calculation. Please try again.",
    calcHelp: "I can help with basic math. Try saying something like 'calculate 5 plus 3' or 'what is 10 times 2'",
    default: (command) => `I heard you say: "${command}". I can help with music, translation, tasks, voice notes, reminders, timers, alarms, weather, search, calculations, opening apps and websites, ChatGPT search, Google Translate, and more! Try saying "help" to see what I can do.`
  },
  hi: {
    greeting: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?',
    wakeWord: 'नमस्ते! मैं सुन रहा हूं। मैं आपकी कैसे मदद कर सकता हूं?',
    help: 'मैं आपकी मदद कर सकता हूं संगीत (Spotify, YouTube, Apple Music), अनुवाद, वॉइस नोट्स, कार्य, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना, चुटकुले, ऐप्स और वेबसाइट्स खोलने में, ChatGPT में खोजने में, Google Translate में और बहुत कुछ! "पॉप म्यूजिक बजाएं", "hello को Spanish में अनुवाद करें", "कल सुबह 9 बजे का रिमाइंडर सेट करें", "मौसम कैसा है", "YouTube खोलें", "ChatGPT में artificial intelligence के बारे में पूछें", या "hello को French में अनुवाद करें" कहने का प्रयास करें!',
    time: (time) => `वर्तमान समय ${time} है`,
    date: (date) => `आज ${date} है`,
    weatherError: "क्षमा करें, मैं अभी मौसम की जानकारी प्राप्त नहीं कर सका।",
    searchError: "क्षमा करें, मैं अभी खोज नहीं कर सका।",
    calcError: "क्षमा करें, मैं गणना को समझ नहीं सका। कृपया पुनः प्रयास करें।",
    calcHelp: "मैं बुनियादी गणित में मदद कर सकता हूं। '5 जमा 3 की गणना करें' या '10 गुणा 2 क्या है' जैसा कहने का प्रयास करें",
    default: (command) => `मैंने आपको कहते सुना: "${command}". मैं संगीत, अनुवाद, कार्य, वॉइस नोट्स, रिमाइंडर्स, टाइमर, अलार्म, मौसम, खोज, गणना, ऐप्स और वेबसाइट्स खोलने में और अधिक में मदद कर सकता हूं! देखें कि मैं क्या कर सकता हूं "मदद" कहने का प्रयास करें।`
  },
  gu: {
    greeting: 'નમસ્તે! હું તમારી કેવી રીતે મદદ કરી શકું?',
    wakeWord: 'નમસ્તે! હું સાંભળી રહ્યો છું. હું તમારી કેવી રીતે મદદ કરી શકું?',
    help: 'હું તમારી મદદ કરી શકું છું સંગીત (Spotify, YouTube, Apple Music), અનુવાદ, વૉઇસ નોંધો, કાર્યો, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી, ચુટકુલા, એપ્સ અને વેબસાઇટ્સ ખોલવામાં, ChatGPT માં શોધવામાં, Google Translate માં અને વધુ! "પોપ મ્યુઝિક વગાડો", "hello ને Spanish માં અનુવાદ કરો", "કાલે સવારે 9 વાગ્યે રિમાઇન્ડર સેટ કરો", "હવામાન કેવું છે", "YouTube ખોલો", "ChatGPT માં artificial intelligence વિશે પૂછો", અથવા "hello ને French માં અનુવાદ કરો" કહેવાનો પ્રયાસ કરો!',
    time: (time) => `વર્તમાન સમય ${time} છે`,
    date: (date) => `આજે ${date} છે`,
    weatherError: "માફ કરશો, હું હવે હવામાનની માહિતી મેળવી શક્યો નથી.",
    searchError: "માફ કરશો, હું હવે શોધ કરી શક્યો નથી.",
    calcError: "માફ કરશો, હું ગણતરી સમજી શક્યો નથી. કૃપા કરીને ફરીથી પ્રયાસ કરો.",
    calcHelp: "હું મૂળભૂત ગણિતમાં મદદ કરી શકું છું. '5 વત્તા 3 ની ગણતરી કરો' અથવા '10 ગુણ્યા 2 શું છે' જેવું કહેવાનો પ્રયાસ કરો",
    default: (command) => `મેં તમને કહેતા સાંભળ્યા: "${command}". હું સંગીત, અનુવાદ, કાર્યો, વૉઇસ નોંધો, રિમાઇન્ડર્સ, ટાઇમર, અલાર્મ, હવામાન, શોધ, ગણતરી, એપ્સ અને વેબસાઇટ્સ ખોલવામાં અને વધુમાં મદદ કરી શકું છું! જુઓ કે હું શું કરી શકું છું "મદદ" કહેવાનો પ્રયાસ કરો.`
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

  // App and website opening functionality
  if (lowerCommand.includes('open') || lowerCommand.includes('launch') || lowerCommand.includes('start') || 
      lowerCommand.includes('go to') || lowerCommand.includes('visit')) {
    const appResult = await openAppOrWebsite(command, detectedLang)
    if (appResult) return appResult
  }

  // ChatGPT search functionality
  if (lowerCommand.includes('chatgpt') || lowerCommand.includes('ask chatgpt') || lowerCommand.includes('search in chatgpt')) {
    const chatgptResult = await handleChatGPTSearch(command, detectedLang)
    if (chatgptResult) return chatgptResult
  }

  // Google Translate functionality
  if (lowerCommand.includes('translate') || lowerCommand.includes('translation') || 
      lowerCommand.includes('अनुवाद') || lowerCommand.includes('અનુવાદ')) {
    const translateResult = await handleGoogleTranslate(command, detectedLang)
    if (translateResult) return translateResult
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

// Apps and websites that can be opened
const appsAndWebsites = {
  // Social Media
  'youtube': { url: 'https://www.youtube.com', name: 'YouTube' },
  'spotify': { url: 'https://open.spotify.com', name: 'Spotify' },
  'chatgpt': { url: 'https://chat.openai.com', name: 'ChatGPT' },
  'gemini': { url: 'https://gemini.google.com', name: 'Google Gemini' },
  'facebook': { url: 'https://www.facebook.com', name: 'Facebook' },
  'instagram': { url: 'https://www.instagram.com', name: 'Instagram' },
  'twitter': { url: 'https://twitter.com', name: 'Twitter' },
  'linkedin': { url: 'https://www.linkedin.com', name: 'LinkedIn' },
  'reddit': { url: 'https://www.reddit.com', name: 'Reddit' },
  'tiktok': { url: 'https://www.tiktok.com', name: 'TikTok' },
  'snapchat': { url: 'https://www.snapchat.com', name: 'Snapchat' },
  'pinterest': { url: 'https://www.pinterest.com', name: 'Pinterest' },
  
  // Productivity & Work
  'gmail': { url: 'https://mail.google.com', name: 'Gmail' },
  'google': { url: 'https://www.google.com', name: 'Google' },
  'google translate': { url: 'https://translate.google.com', name: 'Google Translate' },
  'translate': { url: 'https://translate.google.com', name: 'Google Translate' },
  'outlook': { url: 'https://outlook.live.com', name: 'Outlook' },
  'slack': { url: 'https://slack.com', name: 'Slack' },
  'teams': { url: 'https://teams.microsoft.com', name: 'Microsoft Teams' },
  'zoom': { url: 'https://zoom.us', name: 'Zoom' },
  'discord': { url: 'https://discord.com', name: 'Discord' },
  'trello': { url: 'https://trello.com', name: 'Trello' },
  'notion': { url: 'https://www.notion.so', name: 'Notion' },
  'evernote': { url: 'https://evernote.com', name: 'Evernote' },
  
  // Entertainment & Media
  'netflix': { url: 'https://www.netflix.com', name: 'Netflix' },
  'amazon': { url: 'https://www.amazon.com', name: 'Amazon' },
  'prime': { url: 'https://www.primevideo.com', name: 'Amazon Prime Video' },
  'disney': { url: 'https://www.disneyplus.com', name: 'Disney+' },
  'hulu': { url: 'https://www.hulu.com', name: 'Hulu' },
  'hbo': { url: 'https://www.hbo.com', name: 'HBO' },
  'apple music': { url: 'https://music.apple.com', name: 'Apple Music' },
  'soundcloud': { url: 'https://soundcloud.com', name: 'SoundCloud' },
  'pandora': { url: 'https://www.pandora.com', name: 'Pandora' },
  'deezer': { url: 'https://www.deezer.com', name: 'Deezer' },
  
  // Shopping & E-commerce
  'ebay': { url: 'https://www.ebay.com', name: 'eBay' },
  'walmart': { url: 'https://www.walmart.com', name: 'Walmart' },
  'target': { url: 'https://www.target.com', name: 'Target' },
  'best buy': { url: 'https://www.bestbuy.com', name: 'Best Buy' },
  'home depot': { url: 'https://www.homedepot.com', name: 'Home Depot' },
  'lowes': { url: 'https://www.lowes.com', name: 'Lowe\'s' },
  
  // News & Information
  'cnn': { url: 'https://www.cnn.com', name: 'CNN' },
  'bbc': { url: 'https://www.bbc.com', name: 'BBC' },
  'reuters': { url: 'https://www.reuters.com', name: 'Reuters' },
  'npr': { url: 'https://www.npr.org', name: 'NPR' },
  'wikipedia': { url: 'https://www.wikipedia.org', name: 'Wikipedia' },
  'stack overflow': { url: 'https://stackoverflow.com', name: 'Stack Overflow' },
  'github': { url: 'https://github.com', name: 'GitHub' },
  
  // Travel & Transportation
  'google maps': { url: 'https://maps.google.com', name: 'Google Maps' },
  'maps': { url: 'https://maps.google.com', name: 'Google Maps' },
  'uber': { url: 'https://www.uber.com', name: 'Uber' },
  'lyft': { url: 'https://www.lyft.com', name: 'Lyft' },
  'airbnb': { url: 'https://www.airbnb.com', name: 'Airbnb' },
  'booking': { url: 'https://www.booking.com', name: 'Booking.com' },
  'expedia': { url: 'https://www.expedia.com', name: 'Expedia' },
  
  // Food & Delivery
  'doordash': { url: 'https://www.doordash.com', name: 'DoorDash' },
  'ubereats': { url: 'https://www.ubereats.com', name: 'Uber Eats' },
  'grubhub': { url: 'https://www.grubhub.com', name: 'Grubhub' },
  'postmates': { url: 'https://postmates.com', name: 'Postmates' },
  'yelp': { url: 'https://www.yelp.com', name: 'Yelp' },
  'tripadvisor': { url: 'https://www.tripadvisor.com', name: 'TripAdvisor' },
  
  // Banking & Finance
  'chase': { url: 'https://www.chase.com', name: 'Chase Bank' },
  'bank of america': { url: 'https://www.bankofamerica.com', name: 'Bank of America' },
  'wells fargo': { url: 'https://www.wellsfargo.com', name: 'Wells Fargo' },
  'paypal': { url: 'https://www.paypal.com', name: 'PayPal' },
  'venmo': { url: 'https://venmo.com', name: 'Venmo' },
  'robinhood': { url: 'https://robinhood.com', name: 'Robinhood' },
  
  // Health & Fitness
  'myfitnesspal': { url: 'https://www.myfitnesspal.com', name: 'MyFitnessPal' },
  'fitbit': { url: 'https://www.fitbit.com', name: 'Fitbit' },
  'strava': { url: 'https://www.strava.com', name: 'Strava' },
  'calm': { url: 'https://www.calm.com', name: 'Calm' },
  'headspace': { url: 'https://www.headspace.com', name: 'Headspace' },
  
  // Education & Learning
  'coursera': { url: 'https://www.coursera.org', name: 'Coursera' },
  'udemy': { url: 'https://www.udemy.com', name: 'Udemy' },
  'khan academy': { url: 'https://www.khanacademy.org', name: 'Khan Academy' },
  'duolingo': { url: 'https://www.duolingo.com', name: 'Duolingo' },
  'ted': { url: 'https://www.ted.com', name: 'TED' },
  
  // Gaming
  'steam': { url: 'https://store.steampowered.com', name: 'Steam' },
  'epic games': { url: 'https://www.epicgames.com', name: 'Epic Games' },
  'roblox': { url: 'https://www.roblox.com', name: 'Roblox' },
  'minecraft': { url: 'https://www.minecraft.net', name: 'Minecraft' },
  'fortnite': { url: 'https://www.fortnite.com', name: 'Fortnite' }
}

// Function to open apps and websites
async function openAppOrWebsite(command, language) {
  const lowerCommand = command.toLowerCase()
  
  // Extract the app/website name from the command
  let appName = ''
  
  // Handle different command patterns
  if (lowerCommand.includes('open ')) {
    appName = lowerCommand.replace('open ', '').trim()
  } else if (lowerCommand.includes('launch ')) {
    appName = lowerCommand.replace('launch ', '').trim()
  } else if (lowerCommand.includes('start ')) {
    appName = lowerCommand.replace('start ', '').trim()
  } else if (lowerCommand.includes('go to ')) {
    appName = lowerCommand.replace('go to ', '').trim()
  } else if (lowerCommand.includes('visit ')) {
    appName = lowerCommand.replace('visit ', '').trim()
  }
  
  // Remove common words that might interfere
  appName = appName.replace(/\b(the|a|an)\b/g, '').trim()
  
  // Find the app/website
  for (const [key, app] of Object.entries(appsAndWebsites)) {
    if (appName.includes(key) || key.includes(appName)) {
      // Open the URL in a new tab
      window.open(app.url, '_blank')
      
      // Return response in the appropriate language
      if (language === 'hi') {
        return `${app.name} खोल रहा हूं! नई टैब में खुल गया है।`
      } else if (language === 'gu') {
        return `${app.name} ખોલી રહ્યો છું! નવી ટેબમાં ખુલી ગયું છે.`
      } else {
        return `Opening ${app.name} for you! It should open in a new tab.`
      }
    }
  }
  
  // If no exact match, try to find similar apps
  const similarApps = findSimilarApps(appName)
  if (similarApps.length > 0) {
    if (language === 'hi') {
      return `मैं "${appName}" नहीं ढूंढ पाया, लेकिन यहाँ कुछ समान ऐप्स हैं: ${similarApps.join(', ')}। इनमें से किसी को लॉन्च करने के लिए "open [app name]" कहने का प्रयास करें।`
    } else if (language === 'gu') {
      return `હું "${appName}" શોધી શક્યો નથી, પરંતુ અહીં કેટલાક સમાન એપ્સ છે: ${similarApps.join(', ')}. આમાંથી કોઈને લોન્ચ કરવા માટે "open [app name]" કહેવાનો પ્રયાસ કરો.`
    } else {
      return `I couldn't find "${appName}", but here are some similar apps: ${similarApps.join(', ')}. Try saying "open [app name]" to launch any of these.`
    }
  }
  
  // Default response
  if (language === 'hi') {
    return `मुझे नहीं पता कि "${appName}" कैसे खोला जाए। कुछ लोकप्रिय ऐप्स के लिए "open YouTube", "open Spotify", या "open ChatGPT" कहने का प्रयास करें।`
  } else if (language === 'gu') {
    return `मને ખબર નથી કે "${appName}" કેવી રીતે ખોલવું. કેટલાક લોકપ્રિય એપ્સ માટે "open YouTube", "open Spotify", અથવા "open ChatGPT" કહેવાનો પ્રયાસ કરો.`
  } else {
    return `I'm not sure how to open "${appName}". Try saying "open YouTube", "open Spotify", or "open ChatGPT" for some popular apps.`
  }
}

// Helper function to find similar apps
function findSimilarApps(query) {
  const similar = []
  const queryLower = query.toLowerCase()
  
  for (const [key, app] of Object.entries(appsAndWebsites)) {
    if (key.includes(queryLower) || queryLower.includes(key) || 
        app.name.toLowerCase().includes(queryLower) || 
        queryLower.includes(app.name.toLowerCase())) {
      similar.push(app.name)
    }
  }
  
  return similar.slice(0, 5) // Return max 5 similar apps
}

// Function to handle ChatGPT search queries
async function handleChatGPTSearch(command, language) {
  const lowerCommand = command.toLowerCase()
  
  // Extract search query from different command patterns
  let searchQuery = ''
  
  if (lowerCommand.includes('search in chatgpt about')) {
    searchQuery = command.replace(/search in chatgpt about/i, '').trim()
  } else if (lowerCommand.includes('ask chatgpt about')) {
    searchQuery = command.replace(/ask chatgpt about/i, '').trim()
  } else if (lowerCommand.includes('chatgpt search for')) {
    searchQuery = command.replace(/chatgpt search for/i, '').trim()
  } else if (lowerCommand.includes('chatgpt tell me about')) {
    searchQuery = command.replace(/chatgpt tell me about/i, '').trim()
  } else if (lowerCommand.includes('ask chatgpt')) {
    searchQuery = command.replace(/ask chatgpt/i, '').trim()
  } else if (lowerCommand.includes('chatgpt')) {
    // Extract everything after "chatgpt" if no specific pattern found
    const chatgptIndex = lowerCommand.indexOf('chatgpt')
    if (chatgptIndex !== -1) {
      searchQuery = command.substring(chatgptIndex + 8).trim() // "chatgpt" is 8 characters
    }
  }
  
  // Remove common words that might interfere
  searchQuery = searchQuery.replace(/\b(the|a|an|in|for|about|tell|me|to)\b/g, '').trim()
  
  if (searchQuery) {
    // Encode the search query for URL
    const encodedQuery = encodeURIComponent(searchQuery)
    
    // Open ChatGPT with the search query
    const chatgptUrl = `https://chat.openai.com/?q=${encodedQuery}`
    window.open(chatgptUrl, '_blank')
    
    // Return response in the appropriate language
    if (language === 'hi') {
      return `ChatGPT में "${searchQuery}" के बारे में खोज रहा हूं! नई टैब में खुल गया है।`
    } else if (language === 'gu') {
      return `ChatGPT માં "${searchQuery}" વિશે શોધી રહ્યો છું! નવી ટેબમાં ખુલી ગયું છે.`
    } else {
      return `Searching ChatGPT for "${searchQuery}"! It should open in a new tab.`
    }
  } else {
    // If no search query found, just open ChatGPT
    window.open('https://chat.openai.com', '_blank')
    
    if (language === 'hi') {
      return `ChatGPT खोल रहा हूं! नई टैब में खुल गया है।`
    } else if (language === 'gu') {
      return `ChatGPT ખોલી રહ્યો છું! નવી ટેબમાં ખુલી ગયું છે.`
    } else {
      return `Opening ChatGPT for you! It should open in a new tab.`
    }
  }
}

// Function to handle Google Translate functionality
async function handleGoogleTranslate(command, language) {
  const lowerCommand = command.toLowerCase()
  
  // Extract text and target language from command
  let textToTranslate = ''
  let targetLanguage = ''
  
  if (lowerCommand.includes('translate') || lowerCommand.includes('translation')) {
    const textMatch = command.match(/translate|translation\s+(.*)/i)
    if (textMatch && textMatch[1]) {
      textToTranslate = textMatch[1].trim()
    }
  } else if (lowerCommand.includes('अनुवाद') || lowerCommand.includes('અનુવાદ')) {
    const textMatch = command.match(/अनुवाद|અનુવાદ\s+(.*)/i)
    if (textMatch && textMatch[1]) {
      textToTranslate = textMatch[1].trim()
    }
  }
  
  if (lowerCommand.includes('to') || lowerCommand.includes('માં')) {
    const langMatch = command.match(/to\s+(.*)|માં\s+(.*)/i)
    if (langMatch && langMatch[1]) {
      targetLanguage = langMatch[1].trim()
    }
  } else if (lowerCommand.includes('માં')) {
    const langMatch = command.match(/માં\s+(.*)/i)
    if (langMatch && langMatch[1]) {
      targetLanguage = langMatch[1].trim()
    }
  }
  
  // Remove common words that might interfere
  textToTranslate = textToTranslate.replace(/\b(the|a|an|in|for|about|tell|me|to)\b/g, '').trim()
  targetLanguage = targetLanguage.replace(/\b(the|a|an|in|for|about|tell|me|to)\b/g, '').trim()
  
  if (!textToTranslate || !targetLanguage) {
    if (language === 'hi') {
      return `मैं अनुवाद करने के लिए पाठ और लक्ष्य भाषा का पता नहीं लगा सका। कृपया "translate [text] to [language]" या "translate [text] માં [language]" कहें।`
    } else if (language === 'gu') {
      return `મને અનુવાદ કરવા માટે લખાણ અને લક્ષ્ય ભાષા નો માહિતી મેળવી શક્યો નથી। કૃપા કરીને "translate [text] માં [language]" અથવા "translate [text] to [language]" કહો.`
    } else {
      return `I couldn't understand the text and target language for translation. Please say "translate [text] to [language]" or "translate [text] in [language]".`
    }
  }
  
  // Encode text and target language for URL
  const encodedText = encodeURIComponent(textToTranslate)
  const encodedTargetLang = encodeURIComponent(targetLanguage)
  
  // Construct Google Translate URL
  const translateUrl = `https://translate.google.com/?sl=auto&tl=${encodedTargetLang}&text=${encodedText}`
  window.open(translateUrl, '_blank')
  
  if (language === 'hi') {
    return `Google Translate में "${textToTranslate}" को "${targetLanguage}" में अनुवाद कर रहा हूं! नई टैब में खुल गया है।`
  } else if (language === 'gu') {
    return `ગુગલ અનુવાદ માં "${textToTranslate}" ને "${targetLanguage}" માં અનુવાદ કરવામાં રહ્યો છું! નવી ટેબમાં ખુલી ગયું છે.`
  } else {
    return `Translating "${textToTranslate}" to "${targetLanguage}" in Google Translate! It should open in a new tab.`
  }
}
