// Advanced AI service for translation, voice notes, task automation, and intelligent responses
class AIService {
  constructor() {
    this.supportedLanguages = {
      'english': 'en',
      'spanish': 'es',
      'french': 'fr',
      'german': 'de',
      'italian': 'it',
      'portuguese': 'pt',
      'russian': 'ru',
      'chinese': 'zh',
      'japanese': 'ja',
      'korean': 'ko',
      'arabic': 'ar',
      'hindi': 'hi',
      'dutch': 'nl',
      'swedish': 'sv',
      'norwegian': 'no',
      'danish': 'da',
      'finnish': 'fi',
      'polish': 'pl',
      'turkish': 'tr',
      'greek': 'el'
    }
    
    this.voiceNotes = []
    this.tasks = []
    this.nextId = 1
  }

  async translateText(text, targetLanguage) {
    const normalizedLang = targetLanguage.toLowerCase()
    const langCode = this.supportedLanguages[normalizedLang]
    
    if (langCode) {
      // Use Google Translate API (free tier)
      const translateUrl = `https://translate.google.com/?sl=auto&tl=${langCode}&text=${encodeURIComponent(text)}&op=translate`
      window.open(translateUrl, '_blank')
      return `Translating "${text}" to ${targetLanguage}. Opening Google Translate.`
    }
    
    return `Sorry, I don't support translation to ${targetLanguage}. Supported languages: ${Object.keys(this.supportedLanguages).join(', ')}`
  }

  async createVoiceNote(content) {
    const note = {
      id: this.nextId++,
      content: content,
      timestamp: new Date(),
      tags: this.extractTags(content)
    }
    
    this.voiceNotes.push(note)
    return `Voice note created: "${content}"`
  }

  async createTask(description, priority = 'medium') {
    const task = {
      id: this.nextId++,
      description: description,
      priority: priority,
      completed: false,
      createdAt: new Date(),
      dueDate: this.extractDueDate(description)
    }
    
    this.tasks.push(task)
    return `Task created: "${description}" (Priority: ${priority})`
  }

  async getIntelligentResponse(query) {
    const lowerQuery = query.toLowerCase()
    
    // Smart responses based on context
    if (lowerQuery.includes('how are you') || lowerQuery.includes('how do you feel')) {
      return "I'm doing great! I'm excited to help you with anything you need. How can I assist you today?"
    }
    
    if (lowerQuery.includes('what is your name') || lowerQuery.includes('who are you')) {
      return "I'm your AI Voice Assistant! I'm here to help you with music, tasks, translation, and much more. What would you like to do?"
    }
    
    if (lowerQuery.includes('thank you') || lowerQuery.includes('thanks')) {
      return "You're very welcome! I'm happy to help. Is there anything else you'd like me to do for you?"
    }
    
    if (lowerQuery.includes('goodbye') || lowerQuery.includes('bye')) {
      return "Goodbye! Have a wonderful day. I'll be here when you need me again!"
    }
    
    if (lowerQuery.includes('what can you do') || lowerQuery.includes('help')) {
      return "I can help you with music (Spotify, YouTube, podcasts, radio), translation, voice notes, task management, weather, search, calculations, reminders, alarms, system control, and much more! Just ask me anything!"
    }
    
    if (lowerQuery.includes('joke') || lowerQuery.includes('funny')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? Because he was outstanding in his field!",
        "What do you call a fake noodle? An impasta!",
        "Why don't eggs tell jokes? They'd crack each other up!",
        "What do you call a bear with no teeth? A gummy bear!",
        "Why did the math book look so sad? Because it had too many problems!",
        "What do you call a fish wearing a bowtie? So-fish-ticated!",
        "Why did the computer go to the doctor? Because it had a virus!",
        "What do you call a can opener that doesn't work? A can't opener!",
        "Why did the cookie go to the doctor? Because it was feeling crumbly!"
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }
    
    if (lowerQuery.includes('motivation') || lowerQuery.includes('inspire')) {
      const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
        "The only limit to our realization of tomorrow is our doubts of today. - Franklin D. Roosevelt"
      ]
      return quotes[Math.floor(Math.random() * quotes.length)]
    }
    
    if (lowerQuery.includes('weather') && lowerQuery.includes('good')) {
      return "I hope you're having a great day! Would you like me to check the weather for you?"
    }
    
    if (lowerQuery.includes('music') && lowerQuery.includes('recommend')) {
      return "I'd be happy to recommend some music! Try saying 'Play top hits on Spotify' or 'Play chill music' to get started!"
    }
    
    // Default intelligent response
    return `I understand you said "${query}". I'm here to help with music, translation, tasks, and more. Try saying "help" to see what I can do!`
  }

  extractTranslationCommand(command) {
    const patterns = [
      /translate (.+) to (.+)/i,
      /translate (.+) in (.+)/i,
      /how do you say (.+) in (.+)/i,
      /what is (.+) in (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          text: match[1].trim(),
          targetLanguage: match[2].trim()
        }
      }
    }
    
    return null
  }

  extractVoiceNoteCommand(command) {
    const patterns = [
      /note (.+)/i,
      /voice note (.+)/i,
      /remember (.+)/i,
      /save note (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return match[1].trim()
      }
    }
    
    return null
  }

  extractTaskCommand(command) {
    const patterns = [
      /task (.+)/i,
      /todo (.+)/i,
      /add task (.+)/i,
      /create task (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return match[1].trim()
      }
    }
    
    return null
  }

  extractTags(content) {
    const tags = []
    const words = content.toLowerCase().split(' ')
    
    const tagKeywords = ['urgent', 'important', 'work', 'personal', 'meeting', 'call', 'email', 'shopping', 'grocery', 'exercise', 'health', 'finance', 'travel']
    
    for (const word of words) {
      if (tagKeywords.includes(word)) {
        tags.push(word)
      }
    }
    
    return tags
  }

  extractDueDate(description) {
    const patterns = [
      /today/i,
      /tomorrow/i,
      /next week/i,
      /next month/i,
      /in (\d+) days/i,
      /in (\d+) hours/i
    ]
    
    for (const pattern of patterns) {
      const match = description.match(pattern)
      if (match) {
        const now = new Date()
        
        if (pattern.source.includes('today')) {
          return now
        } else if (pattern.source.includes('tomorrow')) {
          return new Date(now.getTime() + 24 * 60 * 60 * 1000)
        } else if (pattern.source.includes('next week')) {
          return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
        } else if (pattern.source.includes('next month')) {
          return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
        } else if (pattern.source.includes('days')) {
          const days = parseInt(match[1])
          return new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
        } else if (pattern.source.includes('hours')) {
          const hours = parseInt(match[1])
          return new Date(now.getTime() + hours * 60 * 60 * 1000)
        }
      }
    }
    
    return null
  }

  getVoiceNotes() {
    return this.voiceNotes
  }

  getTasks() {
    return this.tasks.filter(task => !task.completed)
  }

  getCompletedTasks() {
    return this.tasks.filter(task => task.completed)
  }

  markTaskComplete(taskId) {
    const task = this.tasks.find(t => t.id === taskId)
    if (task) {
      task.completed = true
      return `Task "${task.description}" marked as complete!`
    }
    return "Task not found."
  }

  deleteVoiceNote(noteId) {
    const index = this.voiceNotes.findIndex(note => note.id === noteId)
    if (index !== -1) {
      const note = this.voiceNotes[index]
      this.voiceNotes.splice(index, 1)
      return `Voice note "${note.content}" deleted.`
    }
    return "Voice note not found."
  }

  getTranslationSuggestions() {
    return [
      'Translate hello to Spanish',
      'Translate thank you to French',
      'Translate good morning to German',
      'Translate how are you to Italian',
      'Translate I love you to Portuguese',
      'Translate goodbye to Russian',
      'Translate please to Chinese',
      'Translate sorry to Japanese',
      'Translate yes to Korean',
      'Translate no to Arabic'
    ]
  }

  getVoiceNoteSuggestions() {
    return [
      'Note buy groceries tomorrow',
      'Note call mom this weekend',
      'Note meeting with team at 3 PM',
      'Note dentist appointment next week',
      'Note pay electricity bill',
      'Note gym workout today',
      'Note read that book',
      'Note clean the house',
      'Note buy birthday gift',
      'Note schedule car maintenance'
    ]
  }

  getTaskSuggestions() {
    return [
      'Task finish project report',
      'Task call client tomorrow',
      'Task buy groceries today',
      'Task schedule meeting next week',
      'Task pay bills this month',
      'Task exercise for 30 minutes',
      'Task read 20 pages',
      'Task clean workspace',
      'Task update resume',
      'Task plan weekend trip'
    ]
  }
}

export default new AIService() 