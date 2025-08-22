// Music service for basic music functionality and website navigation
class MusicService {
  constructor() {
    this.musicWebsites = {
      'spotify': 'https://open.spotify.com',
      'youtube': 'https://www.youtube.com',
      'apple music': 'https://music.apple.com',
      'amazon music': 'https://music.amazon.com',
      'deezer': 'https://www.deezer.com',
      'tidal': 'https://tidal.com',
      'pandora': 'https://www.pandora.com',
      'iheart radio': 'https://www.iheart.com',
      'radio': 'https://www.iheart.com'
    }
    
    this.musicGenres = {
      'pop': 'pop music',
      'rock': 'rock music',
      'jazz': 'jazz music',
      'classical': 'classical music',
      'country': 'country music',
      'hip hop': 'hip hop music',
      'electronic': 'electronic music',
      'blues': 'blues music',
      'folk': 'folk music',
      'reggae': 'reggae music'
    }
  }

  // Open music website
  async openMusicWebsite(website) {
    try {
      const normalizedWebsite = website.toLowerCase()
      const url = this.musicWebsites[normalizedWebsite]
      
      if (url) {
      window.open(url, '_blank')
        return `Opening ${website} for you.`
      } else {
        return `I don't recognize ${website}. I can open Spotify, YouTube, Apple Music, and other popular music sites.`
      }
    } catch (error) {
      console.error('Error opening music website:', error)
      return "Sorry, I couldn't open that music website right now."
    }
  }

  // Search for music on YouTube
  async searchYouTube(query) {
    try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    window.open(searchUrl, '_blank')
      return `Searching YouTube for "${query}". Opening results in a new tab.`
    } catch (error) {
      console.error('Error searching YouTube:', error)
      return "Sorry, I couldn't search YouTube right now."
    }
  }

  // Search for music on Spotify
  async searchSpotify(query) {
    try {
      const searchUrl = `https://open.spotify.com/search/${encodeURIComponent(query)}`
      window.open(searchUrl, '_blank')
      return `Searching Spotify for "${query}". Opening results in a new tab.`
    } catch (error) {
      console.error('Error searching Spotify:', error)
      return "Sorry, I couldn't search Spotify right now."
    }
  }

  // Get music recommendations
  getMusicRecommendations(genre = null) {
    const recommendations = {
      'pop': [
        'Top 40 hits',
        'Latest pop releases',
        'Pop classics',
        'Pop dance hits'
      ],
      'rock': [
        'Classic rock',
        'Alternative rock',
        'Hard rock',
        'Indie rock'
      ],
      'jazz': [
        'Smooth jazz',
        'Traditional jazz',
        'Modern jazz',
        'Jazz fusion'
      ],
      'classical': [
        'Symphony classics',
        'Piano masterpieces',
        'Orchestral works',
        'Chamber music'
      ]
    }
    
    if (genre && recommendations[genre.toLowerCase()]) {
      return recommendations[genre.toLowerCase()]
    }
    
    // Return general recommendations
    return [
      'Top hits of the week',
      'New releases',
      'Trending songs',
      'Classic favorites'
    ]
  }

  // Extract music command from voice input
  extractMusicCommand(command) {
    const patterns = [
      /play (?:some )?(.+)/i,
      /play (.+) music/i,
      /start (.+) music/i,
      /listen to (.+)/i,
      /put on (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const query = match[1].trim()
        
        // Check if it's a genre
        if (this.musicGenres[query.toLowerCase()]) {
          return {
            type: 'genre',
            query: query,
            genre: query.toLowerCase()
          }
        }
        
        // Check if it's a website
        if (this.musicWebsites[query.toLowerCase()]) {
          return {
            type: 'website',
            query: query,
            website: query.toLowerCase()
          }
        }
        
        // General music search
        return {
          type: 'search',
          query: query
        }
      }
    }
    
    return null
  }

  // Extract YouTube command
  extractYouTubeCommand(command) {
    const patterns = [
      /play (.+) on youtube/i,
      /youtube (.+)/i,
      /search youtube for (.+)/i,
      /find (.+) on youtube/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          type: 'youtube',
          query: match[1].trim()
        }
      }
    }
    
    return null
  }

  // Extract Spotify command
  extractSpotifyCommand(command) {
    const patterns = [
      /play (.+) on spotify/i,
      /spotify (.+)/i,
      /search spotify for (.+)/i,
      /find (.+) on spotify/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          type: 'spotify',
          query: match[1].trim()
        }
      }
    }
    
    return null
  }

  // Extract website command
  extractWebsiteCommand(command) {
    const patterns = [
      /open (.+)/i,
      /go to (.+)/i,
      /visit (.+)/i,
      /navigate to (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        const website = match[1].trim().toLowerCase()
        if (this.musicWebsites[website]) {
        return {
            type: 'website',
            query: website,
            website: website
          }
        }
      }
    }
    
    return null
  }

  // Get music suggestions based on time of day
  getTimeBasedSuggestions() {
    const hour = new Date().getHours()
    
    if (hour >= 6 && hour < 12) {
      return [
        'Upbeat morning music',
        'Energy-boosting songs',
        'Motivational tracks',
        'Fresh start playlist'
      ]
    } else if (hour >= 12 && hour < 17) {
      return [
        'Afternoon vibes',
        'Productivity music',
        'Focus playlist',
        'Work-friendly tunes'
      ]
    } else if (hour >= 17 && hour < 21) {
      return [
        'Evening relaxation',
        'Dinner music',
        'Chill vibes',
        'Sunset playlist'
      ]
    } else {
    return [
        'Night time music',
        'Sleep sounds',
        'Calm melodies',
        'Lullaby playlist'
      ]
    }
  }

  // Get music mood suggestions
  getMoodBasedSuggestions(mood) {
    const moodMusic = {
      'happy': ['Upbeat pop', 'Feel-good songs', 'Party music', 'Summer hits'],
      'sad': ['Comforting ballads', 'Emotional songs', 'Healing music', 'Soft melodies'],
      'energetic': ['High-energy tracks', 'Workout music', 'Dance hits', 'Rock anthems'],
      'relaxed': ['Ambient sounds', 'Nature music', 'Smooth jazz', 'Classical pieces'],
      'focused': ['Instrumental music', 'Lo-fi beats', 'Classical focus', 'Study music'],
      'romantic': ['Love songs', 'Romantic ballads', 'Intimate music', 'Couple songs']
    }
    
    return moodMusic[mood.toLowerCase()] || ['Popular music', 'Top hits', 'Trending songs']
  }

  // Get music trivia
  getMusicTrivia() {
    const trivia = [
      "The longest recorded song is 'Longplayer' which has been playing since 1999 and will continue until 2999.",
      "The shortest recorded song is 'You Suffer' by Napalm Death, lasting just 1.316 seconds.",
      "The most expensive musical instrument ever sold was a Stradivarius violin for $16 million.",
      "The first song played in space was 'Happy Birthday' by the Apollo 11 astronauts.",
      "The most covered song in history is 'Yesterday' by The Beatles, with over 2,200 cover versions.",
      "The first music video ever made was 'Video Killed the Radio Star' by The Buggles in 1979.",
      "The longest concert ever performed lasted 639 hours and 34 minutes.",
      "The most expensive concert ticket ever sold was for a 2010 Paul McCartney concert at $1,000,000."
    ]
    
    return trivia[Math.floor(Math.random() * trivia.length)]
  }

  // Get music facts
  getMusicFacts() {
    const facts = [
      "Listening to music can reduce anxiety by up to 65%.",
      "Your heartbeat changes to mimic the music you listen to.",
      "Music can help plants grow faster.",
      "The human brain releases dopamine when listening to music.",
      "Classical music can improve memory and concentration.",
      "Music therapy is used in hospitals to help patients recover.",
      "The average person listens to music for 4 hours per day.",
      "Music can help reduce pain and improve mood during exercise."
    ]
    
    return facts[Math.floor(Math.random() * facts.length)]
  }

  // Get music commands help
  getMusicCommandsHelp() {
    return [
      "Say 'play pop music' to hear pop songs",
      "Say 'open Spotify' to go to Spotify",
      "Say 'search YouTube for jazz' to find jazz on YouTube",
      "Say 'play relaxing music' for calming tunes",
      "Say 'music trivia' for interesting music facts",
      "Say 'music recommendations' for song suggestions"
    ]
  }
}

export default new MusicService() 