// System control service for opening apps, websites, and system operations
class SystemControlService {
  constructor() {
    this.apps = {
      youtube: 'https://www.youtube.com',
      google: 'https://www.google.com',
      gmail: 'https://mail.google.com',
      maps: 'https://maps.google.com',
      facebook: 'https://www.facebook.com',
      twitter: 'https://twitter.com',
      instagram: 'https://www.instagram.com',
      linkedin: 'https://www.linkedin.com',
      github: 'https://github.com',
      netflix: 'https://www.netflix.com',
      spotify: 'https://open.spotify.com',
      amazon: 'https://www.amazon.com',
      ebay: 'https://www.ebay.com',
      wikipedia: 'https://www.wikipedia.org',
      stackoverflow: 'https://stackoverflow.com',
      reddit: 'https://www.reddit.com',
      discord: 'https://discord.com',
      zoom: 'https://zoom.us',
      teams: 'https://teams.microsoft.com',
      slack: 'https://slack.com'
    }
    
    this.systemCommands = {
      'volume up': () => this.adjustVolume(10),
      'volume down': () => this.adjustVolume(-10),
      'mute': () => this.muteAudio(),
      'unmute': () => this.unmuteAudio(),
      'brightness up': () => this.adjustBrightness(10),
      'brightness down': () => this.adjustBrightness(-10),
      'screenshot': () => this.takeScreenshot(),
      'fullscreen': () => this.toggleFullscreen()
    }
  }

  async openApp(appName) {
    console.log('Opening app:', appName)
    const normalizedName = appName.toLowerCase().replace(/\s+/g, '')
    console.log('Normalized name:', normalizedName)
    console.log('Available apps:', Object.keys(this.apps))
    
    if (this.apps[normalizedName]) {
      const url = this.apps[normalizedName]
      console.log('Opening URL:', url)
      window.open(url, '_blank')
      return `Opening ${appName} in a new tab.`
    }
    
    console.log('App not found:', normalizedName)
    return `I don't know how to open ${appName}. Try saying "open YouTube" or "open Google".`
  }

  async executeSystemCommand(command) {
    const normalizedCommand = command.toLowerCase()
    
    if (this.systemCommands[normalizedCommand]) {
      try {
        await this.systemCommands[normalizedCommand]()
        return `Executed ${command} successfully.`
      } catch (error) {
        return `Sorry, I couldn't execute ${command}. This feature may not be supported in your browser.`
      }
    }
    
    return `I don't recognize the system command "${command}".`
  }

  adjustVolume(change) {
    // Browser API for volume control (limited)
    console.log(`Volume adjustment: ${change}`)
    return 'Volume control is limited in web browsers for security reasons.'
  }

  muteAudio() {
    console.log('Muting audio')
    return 'Audio mute control is limited in web browsers.'
  }

  unmuteAudio() {
    console.log('Unmuting audio')
    return 'Audio unmute control is limited in web browsers.'
  }

  adjustBrightness(change) {
    console.log(`Brightness adjustment: ${change}`)
    return 'Brightness control is limited in web browsers.'
  }

  takeScreenshot() {
    // Use browser's screenshot API if available
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia({ video: true })
        .then(stream => {
          console.log('Screenshot capability available')
        })
        .catch(err => {
          console.log('Screenshot not supported')
        })
    }
    return 'Screenshot functionality is limited in web browsers.'
  }

  toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen()
    }
    return 'Toggled fullscreen mode.'
  }

  extractAppName(command) {
    console.log('Extracting app name from command:', command)
    const patterns = [
      /open (.+)/i,
      /launch (.+)/i,
      /start (.+)/i,
      /go to (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      console.log('Pattern:', pattern, 'Match:', match)
      if (match) {
        const appName = match[1].trim()
        console.log('Extracted app name:', appName)
        return appName
      }
    }
    
    console.log('No app name extracted')
    return null
  }

  extractSystemCommand(command) {
    const patterns = [
      /(volume up|volume down|mute|unmute)/i,
      /(brightness up|brightness down)/i,
      /(screenshot|fullscreen)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return match[1].toLowerCase()
      }
    }
    
    return null
  }
}

export default new SystemControlService() 