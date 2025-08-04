// Smart home service for controlling lights, thermostats, security, and home automation
class SmartHomeService {
  constructor() {
    this.devices = {
      lights: {
        'living room': { status: 'off', brightness: 0, color: 'white' },
        'bedroom': { status: 'off', brightness: 0, color: 'white' },
        'kitchen': { status: 'off', brightness: 0, color: 'white' },
        'bathroom': { status: 'off', brightness: 0, color: 'white' },
        'office': { status: 'off', brightness: 0, color: 'white' },
        'garage': { status: 'off', brightness: 0, color: 'white' },
        'garden': { status: 'off', brightness: 0, color: 'white' },
        'all': { status: 'off', brightness: 0, color: 'white' }
      },
      thermostat: {
        temperature: 72,
        mode: 'cool',
        fan: 'auto'
      },
      security: {
        alarm: 'disarmed',
        cameras: 'off',
        locks: 'locked',
        motion: 'enabled'
      },
      appliances: {
        'coffee maker': 'off',
        'dishwasher': 'off',
        'washing machine': 'off',
        'dryer': 'off',
        'oven': 'off',
        'microwave': 'off',
        'refrigerator': 'on',
        'tv': 'off'
      }
    }
    
    this.scenes = {
      'movie mode': () => this.activateMovieMode(),
      'sleep mode': () => this.activateSleepMode(),
      'work mode': () => this.activateWorkMode(),
      'party mode': () => this.activatePartyMode(),
      'away mode': () => this.activateAwayMode(),
      'welcome home': () => this.activateWelcomeHome(),
      'good morning': () => this.activateGoodMorning(),
      'good night': () => this.activateGoodNight()
    }
  }

  async controlLights(room, action, brightness = 100, color = 'white') {
    const normalizedRoom = room.toLowerCase()
    const normalizedAction = action.toLowerCase()
    
    if (this.devices.lights[normalizedRoom]) {
      const light = this.devices.lights[normalizedRoom]
      
      switch (normalizedAction) {
        case 'on':
        case 'turn on':
        case 'switch on':
          light.status = 'on'
          light.brightness = brightness
          light.color = color
          return `Turned on ${room} lights at ${brightness}% brightness.`
          
        case 'off':
        case 'turn off':
        case 'switch off':
          light.status = 'off'
          light.brightness = 0
          return `Turned off ${room} lights.`
          
        case 'dim':
        case 'lower':
          light.brightness = Math.max(0, light.brightness - 20)
          return `Dimmed ${room} lights to ${light.brightness}% brightness.`
          
        case 'brighten':
        case 'increase':
          light.brightness = Math.min(100, light.brightness + 20)
          return `Brightened ${room} lights to ${light.brightness}% brightness.`
          
        case 'set':
          light.brightness = Math.max(0, Math.min(100, brightness))
          return `Set ${room} lights to ${light.brightness}% brightness.`
          
        default:
          return `I don't understand that light command. Try "turn on", "turn off", "dim", or "brighten".`
      }
    }
    
    return `I don't recognize the room "${room}". Available rooms: ${Object.keys(this.devices.lights).join(', ')}`
  }

  async controlThermostat(action, temperature = 72) {
    const normalizedAction = action.toLowerCase()
    
    switch (normalizedAction) {
      case 'set':
      case 'set temperature':
        this.devices.thermostat.temperature = temperature
        return `Set thermostat to ${temperature}°F.`
        
      case 'increase':
      case 'warmer':
        this.devices.thermostat.temperature = Math.min(90, this.devices.thermostat.temperature + 2)
        return `Increased temperature to ${this.devices.thermostat.temperature}°F.`
        
      case 'decrease':
      case 'cooler':
        this.devices.thermostat.temperature = Math.max(60, this.devices.thermostat.temperature - 2)
        return `Decreased temperature to ${this.devices.thermostat.temperature}°F.`
        
      case 'heat':
      case 'heating':
        this.devices.thermostat.mode = 'heat'
        return `Switched to heating mode.`
        
      case 'cool':
      case 'cooling':
        this.devices.thermostat.mode = 'cool'
        return `Switched to cooling mode.`
        
      case 'auto':
        this.devices.thermostat.mode = 'auto'
        return `Switched to auto mode.`
        
      case 'fan on':
        this.devices.thermostat.fan = 'on'
        return `Turned on fan.`
        
      case 'fan off':
        this.devices.thermostat.fan = 'auto'
        return `Set fan to auto mode.`
        
      default:
        return `Current temperature is ${this.devices.thermostat.temperature}°F in ${this.devices.thermostat.mode} mode.`
    }
  }

  async controlSecurity(action) {
    const normalizedAction = action.toLowerCase()
    
    switch (normalizedAction) {
      case 'arm':
      case 'arm alarm':
        this.devices.security.alarm = 'armed'
        return `Security alarm armed.`
        
      case 'disarm':
      case 'disarm alarm':
        this.devices.security.alarm = 'disarmed'
        return `Security alarm disarmed.`
        
      case 'lock':
      case 'lock doors':
        this.devices.security.locks = 'locked'
        return `All doors locked.`
        
      case 'unlock':
      case 'unlock doors':
        this.devices.security.locks = 'unlocked'
        return `All doors unlocked.`
        
      case 'cameras on':
        this.devices.security.cameras = 'on'
        return `Security cameras activated.`
        
      case 'cameras off':
        this.devices.security.cameras = 'off'
        return `Security cameras deactivated.`
        
      case 'motion on':
        this.devices.security.motion = 'enabled'
        return `Motion sensors enabled.`
        
      case 'motion off':
        this.devices.security.motion = 'disabled'
        return `Motion sensors disabled.`
        
      default:
        return `Security status: Alarm ${this.devices.security.alarm}, Doors ${this.devices.security.locks}, Cameras ${this.devices.security.cameras}.`
    }
  }

  async controlAppliance(appliance, action) {
    const normalizedAppliance = appliance.toLowerCase()
    const normalizedAction = action.toLowerCase()
    
    if (this.devices.appliances[normalizedAppliance]) {
      if (normalizedAction === 'on' || normalizedAction === 'turn on') {
        this.devices.appliances[normalizedAppliance] = 'on'
        return `Turned on ${appliance}.`
      } else if (normalizedAction === 'off' || normalizedAction === 'turn off') {
        this.devices.appliances[normalizedAppliance] = 'off'
        return `Turned off ${appliance}.`
      } else {
        return `I don't understand that command for ${appliance}. Try "turn on" or "turn off".`
      }
    }
    
    return `I don't recognize the appliance "${appliance}". Available appliances: ${Object.keys(this.devices.appliances).join(', ')}`
  }

  async activateScene(sceneName) {
    const normalizedScene = sceneName.toLowerCase()
    
    if (this.scenes[normalizedScene]) {
      return await this.scenes[normalizedScene]()
    }
    
    return `I don't recognize the scene "${sceneName}". Available scenes: ${Object.keys(this.scenes).join(', ')}`
  }

  activateMovieMode() {
    this.devices.lights['living room'].status = 'on'
    this.devices.lights['living room'].brightness = 20
    this.devices.lights['living room'].color = 'blue'
    this.devices.appliances['tv'] = 'on'
    this.devices.thermostat.temperature = 70
    return `Movie mode activated! Dimmed lights, turned on TV, and set comfortable temperature.`
  }

  activateSleepMode() {
    Object.keys(this.devices.lights).forEach(room => {
      this.devices.lights[room].status = 'off'
    })
    this.devices.lights['bedroom'].status = 'on'
    this.devices.lights['bedroom'].brightness = 10
    this.devices.lights['bedroom'].color = 'warm'
    this.devices.thermostat.temperature = 68
    this.devices.security.alarm = 'armed'
    return `Sleep mode activated! Bedroom lights dimmed, temperature lowered, and security armed.`
  }

  activateWorkMode() {
    this.devices.lights['office'].status = 'on'
    this.devices.lights['office'].brightness = 100
    this.devices.lights['office'].color = 'white'
    this.devices.thermostat.temperature = 72
    this.devices.appliances['coffee maker'] = 'on'
    return `Work mode activated! Office lights bright, comfortable temperature, and coffee brewing.`
  }

  activatePartyMode() {
    Object.keys(this.devices.lights).forEach(room => {
      this.devices.lights[room].status = 'on'
      this.devices.lights[room].brightness = 80
      this.devices.lights[room].color = 'colorful'
    })
    this.devices.appliances['tv'] = 'on'
    this.devices.thermostat.temperature = 70
    return `Party mode activated! All lights colorful and bright, TV on, and perfect party temperature!`
  }

  activateAwayMode() {
    Object.keys(this.devices.lights).forEach(room => {
      this.devices.lights[room].status = 'off'
    })
    this.devices.security.alarm = 'armed'
    this.devices.security.cameras = 'on'
    this.devices.security.motion = 'enabled'
    this.devices.thermostat.temperature = 75
    return `Away mode activated! All lights off, security armed, cameras on, and energy-saving temperature.`
  }

  activateWelcomeHome() {
    this.devices.lights['living room'].status = 'on'
    this.devices.lights['living room'].brightness = 60
    this.devices.lights['kitchen'].status = 'on'
    this.devices.lights['kitchen'].brightness = 80
    this.devices.security.alarm = 'disarmed'
    this.devices.thermostat.temperature = 72
    return `Welcome home! Living room and kitchen lights on, security disarmed, and comfortable temperature set.`
  }

  activateGoodMorning() {
    this.devices.lights['bedroom'].status = 'on'
    this.devices.lights['bedroom'].brightness = 100
    this.devices.lights['kitchen'].status = 'on'
    this.devices.lights['kitchen'].brightness = 80
    this.devices.appliances['coffee maker'] = 'on'
    this.devices.thermostat.temperature = 72
    this.devices.security.alarm = 'disarmed'
    return `Good morning! Bedroom and kitchen lights bright, coffee brewing, and perfect morning temperature.`
  }

  activateGoodNight() {
    Object.keys(this.devices.lights).forEach(room => {
      if (room !== 'bedroom') {
        this.devices.lights[room].status = 'off'
      }
    })
    this.devices.lights['bedroom'].status = 'on'
    this.devices.lights['bedroom'].brightness = 20
    this.devices.lights['bedroom'].color = 'warm'
    this.devices.thermostat.temperature = 68
    this.devices.security.alarm = 'armed'
    return `Good night! All lights off except bedroom, temperature lowered, and security armed for peaceful sleep.`
  }

  extractLightCommand(command) {
    const patterns = [
      /(turn on|turn off|switch on|switch off|dim|brighten|set) (.+) lights?/i,
      /lights? (.+) (turn on|turn off|switch on|switch off|dim|brighten|set)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          action: match[1] || match[3],
          room: match[2] || match[1]
        }
      }
    }
    
    return null
  }

  extractThermostatCommand(command) {
    const patterns = [
      /(set|increase|decrease|warmer|cooler) temperature (?:to )?(\d+)/i,
      /thermostat (set|increase|decrease|warmer|cooler) (?:to )?(\d+)/i,
      /(heat|cool|auto|fan on|fan off)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          action: match[1],
          temperature: match[2] ? parseInt(match[2]) : null
        }
      }
    }
    
    return null
  }

  extractSecurityCommand(command) {
    const patterns = [
      /(arm|disarm) alarm/i,
      /(lock|unlock) doors?/i,
      /cameras (on|off)/i,
      /motion (on|off)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          action: `${match[2] || match[1]} ${match[1] || match[2]}`
        }
      }
    }
    
    return null
  }

  extractSceneCommand(command) {
    const patterns = [
      /activate (.+) mode/i,
      /(.+) mode/i,
      /scene (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return match[1].trim()
      }
    }
    
    return null
  }

  getLightSuggestions() {
    return [
      'Turn on living room lights',
      'Turn off bedroom lights',
      'Dim kitchen lights',
      'Brighten office lights',
      'Set bathroom lights to 50%',
      'Turn on all lights',
      'Turn off all lights',
      'Turn on garden lights'
    ]
  }

  getThermostatSuggestions() {
    return [
      'Set temperature to 72',
      'Increase temperature',
      'Decrease temperature',
      'Switch to heat mode',
      'Switch to cool mode',
      'Turn on fan',
      'Turn off fan',
      'What is the temperature?'
    ]
  }

  getSecuritySuggestions() {
    return [
      'Arm alarm',
      'Disarm alarm',
      'Lock doors',
      'Unlock doors',
      'Turn on cameras',
      'Turn off cameras',
      'Enable motion sensors',
      'Disable motion sensors'
    ]
  }

  getSceneSuggestions() {
    return [
      'Activate movie mode',
      'Activate sleep mode',
      'Activate work mode',
      'Activate party mode',
      'Activate away mode',
      'Welcome home',
      'Good morning',
      'Good night'
    ]
  }
}

export default new SmartHomeService() 