// Voice command processing utilities
class VoiceProcessor {
  constructor() {
    this.commands = {
      time: this.getTime,
      date: this.getDate,
      weather: this.getWeather,
      joke: this.getJoke,
      greeting: this.getGreeting,
      help: this.getHelp,
      calculator: this.calculate,
      search: this.searchWeb
    };
  }

  // Process voice command and return appropriate response
  async processCommand(command) {
    const lowerCommand = command.toLowerCase();
    
    // Check for specific command patterns
    for (const [key, handler] of Object.entries(this.commands)) {
      if (lowerCommand.includes(key)) {
        return await handler.call(this, command);
      }
    }

    // Check for time-related commands
    if (lowerCommand.includes('time') || lowerCommand.includes('what time')) {
      return this.getTime();
    }

    // Check for date-related commands
    if (lowerCommand.includes('date') || lowerCommand.includes('what day')) {
      return this.getDate();
    }

    // Check for weather-related commands
    if (lowerCommand.includes('weather') || lowerCommand.includes('temperature')) {
      return this.getWeather(command);
    }

    // Check for joke-related commands
    if (lowerCommand.includes('joke') || lowerCommand.includes('funny')) {
      return this.getJoke();
    }

    // Check for greeting commands
    if (lowerCommand.includes('hello') || lowerCommand.includes('hi') || lowerCommand.includes('hey')) {
      return this.getGreeting();
    }

    // Check for help commands
    if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
      return this.getHelp();
    }

    // Check for calculator commands
    if (lowerCommand.includes('calculate') || lowerCommand.includes('math')) {
      return this.calculate(command);
    }

    // Default response
    return this.getDefaultResponse(command);
  }

  getTime() {
    const now = new Date();
    return `The current time is ${now.toLocaleTimeString()}`;
  }

  getDate() {
    const now = new Date();
    return `Today is ${now.toLocaleDateString()}`;
  }

  getWeather(command) {
    // Extract city name from command if present
    const cityMatch = command.match(/weather (?:in|for|at) (\w+)/i);
    const city = cityMatch ? cityMatch[1] : 'your location';
    return `I can help you with weather information for ${city}. Please use the weather feature in the app.`;
  }

  getJoke() {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the scarecrow win an award? Because he was outstanding in his field!",
      "What do you call a fake noodle? An impasta!",
      "Why don't eggs tell jokes? They'd crack each other up!",
      "What do you call a bear with no teeth? A gummy bear!",
      "Why did the math book look so sad? Because it had too many problems!",
      "What do you call a fish wearing a bowtie? So-fish-ticated!",
      "Why don't skeletons fight each other? They don't have the guts!",
      "What do you call a can opener that doesn't work? A can't opener!",
      "Why did the cookie go to the doctor? Because it was feeling crumbly!"
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  getGreeting() {
    const greetings = [
      "Hello! How can I assist you today?",
      "Hi there! What can I help you with?",
      "Hey! I'm here to help. What do you need?",
      "Greetings! How may I be of service?",
      "Hello! I'm your AI assistant. What would you like to know?"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  getHelp() {
    return `I can help you with many things! Here are some examples:
    • "What time is it?" - Get current time
    • "What's the date?" - Get current date
    • "Tell me a joke" - Get a random joke
    • "What's the weather?" - Get weather information
    • "Calculate 5 plus 3" - Basic math
    • "Hello" - Greet me
    Just speak naturally and I'll try to help!`;
  }

  calculate(command) {
    try {
      // Extract numbers and operation from command
      const numbers = command.match(/\d+/g);
      const operation = command.match(/(plus|minus|times|divided by|multiply|add|subtract)/i);
      
      if (!numbers || numbers.length < 2) {
        return "I need at least two numbers to calculate. Try saying something like 'calculate 5 plus 3'";
      }

      const num1 = parseInt(numbers[0]);
      const num2 = parseInt(numbers[1]);
      let result;

      if (operation) {
        const op = operation[0].toLowerCase();
        switch (op) {
          case 'plus':
          case 'add':
            result = num1 + num2;
            break;
          case 'minus':
          case 'subtract':
            result = num1 - num2;
            break;
          case 'times':
          case 'multiply':
            result = num1 * num2;
            break;
          case 'divided by':
            result = num1 / num2;
            break;
          default:
            return "I can perform basic math operations: plus, minus, times, and divided by.";
        }
        return `The result of ${num1} ${op} ${num2} is ${result}`;
      } else {
        return "Please specify an operation like 'plus', 'minus', 'times', or 'divided by'";
      }
    } catch (error) {
      return "I'm sorry, I couldn't understand the calculation. Please try again.";
    }
  }

  searchWeb(command) {
    const searchMatch = command.match(/search (?:for )?(.+)/i);
    if (searchMatch) {
      const query = searchMatch[1];
      return `I can help you search for "${query}". Please use the search feature in the app.`;
    }
    return "What would you like me to search for?";
  }

  getDefaultResponse(command) {
    return `I heard you say: "${command}". I'm still learning, but I can help with time, weather, jokes, calculations, and more! Try saying "help" to see what I can do.`;
  }
}

module.exports = VoiceProcessor; 