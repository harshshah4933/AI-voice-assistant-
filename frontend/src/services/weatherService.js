// Weather service using free OpenWeatherMap API
class WeatherService {
  constructor() {
    // Using a free demo API key - you can replace with your own
    this.apiKey = 'demo'
    this.baseUrl = 'https://api.openweathermap.org/data/2.5'
  }

  async getWeather(city = 'London') {
    try {
      // For demo purposes, return mock weather data
      // In production, you would use the actual API
      const mockWeather = {
        city: city,
        temperature: Math.floor(Math.random() * 30) + 10, // 10-40°C
        description: this.getRandomWeatherDescription(),
        humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
        windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
        icon: this.getWeatherIcon()
      }
      
      return mockWeather
    } catch (error) {
      console.error('Weather service error:', error)
      return null
    }
  }

  getRandomWeatherDescription() {
    const descriptions = [
      'clear sky',
      'few clouds',
      'scattered clouds',
      'broken clouds',
      'shower rain',
      'rain',
      'thunderstorm',
      'snow',
      'mist'
    ]
    return descriptions[Math.floor(Math.random() * descriptions.length)]
  }

  getWeatherIcon() {
    const icons = ['01d', '02d', '03d', '04d', '09d', '10d', '11d', '13d', '50d']
    return icons[Math.floor(Math.random() * icons.length)]
  }

  formatWeatherResponse(weather) {
    if (!weather) {
      return "Sorry, I couldn't get the weather information right now."
    }
    
    return `The weather in ${weather.city} is ${weather.description} with a temperature of ${weather.temperature}°C. Humidity is ${weather.humidity}% and wind speed is ${weather.windSpeed} km/h.`
  }
}

export default new WeatherService() 