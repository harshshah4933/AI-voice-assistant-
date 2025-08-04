// Music and entertainment service for Spotify, YouTube, podcasts, and radio
class MusicService {
  constructor() {
    this.spotifyPlaylists = {
      'top hits': 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      'chill': 'https://open.spotify.com/playlist/37i9dQZF1DX3WvGXM8H5jI',
      'workout': 'https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP',
      'jazz': 'https://open.spotify.com/playlist/37i9dQZF1DXbITWG1ZJKYt',
      'classical': 'https://open.spotify.com/playlist/37i9dQZF1DX9OZisIoJQhG',
      'rock': 'https://open.spotify.com/playlist/37i9dQZF1DX5Vy6DFOcx00',
      'pop': 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      'hip hop': 'https://open.spotify.com/playlist/37i9dQZF1DX5Vy6DFOcx00',
      'country': 'https://open.spotify.com/playlist/37i9dQZF1DX5Vy6DFOcx00',
      'electronic': 'https://open.spotify.com/playlist/37i9dQZF1DX5Vy6DFOcx00'
    }
    
    this.youtubeChannels = {
      'music': 'https://www.youtube.com/results?search_query=music',
      'gaming': 'https://www.youtube.com/results?search_query=gaming',
      'news': 'https://www.youtube.com/results?search_query=news',
      'comedy': 'https://www.youtube.com/results?search_query=comedy',
      'education': 'https://www.youtube.com/results?search_query=education',
      'sports': 'https://www.youtube.com/results?search_query=sports',
      'cooking': 'https://www.youtube.com/results?search_query=cooking',
      'travel': 'https://www.youtube.com/results?search_query=travel',
      'fitness': 'https://www.youtube.com/results?search_query=fitness',
      'technology': 'https://www.youtube.com/results?search_query=technology'
    }
    
    this.podcasts = {
      'news': 'https://www.spotify.com/us/podcasts/',
      'comedy': 'https://www.spotify.com/us/podcasts/',
      'business': 'https://www.spotify.com/us/podcasts/',
      'technology': 'https://www.spotify.com/us/podcasts/',
      'health': 'https://www.spotify.com/us/podcasts/',
      'education': 'https://www.spotify.com/us/podcasts/',
      'true crime': 'https://www.spotify.com/us/podcasts/',
      'sports': 'https://www.spotify.com/us/podcasts/',
      'music': 'https://www.spotify.com/us/podcasts/',
      'science': 'https://www.spotify.com/us/podcasts/'
    }
    
    this.radioStations = {
      'pop radio': 'https://www.iheart.com/pop/',
      'rock radio': 'https://www.iheart.com/rock/',
      'jazz radio': 'https://www.iheart.com/jazz/',
      'classical radio': 'https://www.iheart.com/classical/',
      'country radio': 'https://www.iheart.com/country/',
      'hip hop radio': 'https://www.iheart.com/hip-hop/',
      'electronic radio': 'https://www.iheart.com/electronic/',
      'news radio': 'https://www.iheart.com/news/',
      'sports radio': 'https://www.iheart.com/sports/',
      'talk radio': 'https://www.iheart.com/talk/'
    }
  }

  async playSpotify(playlist) {
    const normalizedPlaylist = playlist.toLowerCase()
    
    if (this.spotifyPlaylists[normalizedPlaylist]) {
      const url = this.spotifyPlaylists[normalizedPlaylist]
      window.open(url, '_blank')
      return `Playing ${playlist} playlist on Spotify!`
    }
    
    // Search for the playlist
    const searchUrl = `https://open.spotify.com/search/${encodeURIComponent(playlist)}`
    window.open(searchUrl, '_blank')
    return `Searching for "${playlist}" on Spotify!`
  }

  async playYouTube(query) {
    const normalizedQuery = query.toLowerCase()
    
    if (this.youtubeChannels[normalizedQuery]) {
      const url = this.youtubeChannels[normalizedQuery]
      window.open(url, '_blank')
      return `Opening ${query} videos on YouTube!`
    }
    
    // Search for the query
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    window.open(searchUrl, '_blank')
    return `Searching for "${query}" on YouTube!`
  }

  async playPodcast(category) {
    const normalizedCategory = category.toLowerCase()
    
    if (this.podcasts[normalizedCategory]) {
      const url = this.podcasts[normalizedCategory]
      window.open(url, '_blank')
      return `Opening ${category} podcasts!`
    }
    
    // Search for podcasts
    const searchUrl = `https://www.spotify.com/us/podcasts/search/${encodeURIComponent(category)}`
    window.open(searchUrl, '_blank')
    return `Searching for "${category}" podcasts!`
  }

  async playRadio(station) {
    const normalizedStation = station.toLowerCase()
    
    if (this.radioStations[normalizedStation]) {
      const url = this.radioStations[normalizedStation]
      window.open(url, '_blank')
      return `Playing ${station} radio!`
    }
    
    // Search for radio stations
    const searchUrl = `https://www.iheart.com/search/?searchTerm=${encodeURIComponent(station)}`
    window.open(searchUrl, '_blank')
    return `Searching for "${station}" radio stations!`
  }

  extractMusicCommand(command) {
    const patterns = [
      /play (.+) on spotify/i,
      /spotify (.+)/i,
      /play (.+) music/i,
      /music (.+)/i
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

  extractYouTubeCommand(command) {
    const patterns = [
      /play (.+) on youtube/i,
      /youtube (.+)/i,
      /watch (.+) on youtube/i,
      /search (.+) on youtube/i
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

  extractPodcastCommand(command) {
    const patterns = [
      /play (.+) podcast/i,
      /podcast (.+)/i,
      /listen to (.+) podcast/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          type: 'podcast',
          query: match[1].trim()
        }
      }
    }
    
    return null
  }

  extractRadioCommand(command) {
    const patterns = [
      /play (.+) radio/i,
      /radio (.+)/i,
      /listen to (.+) radio/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return {
          type: 'radio',
          query: match[1].trim()
        }
      }
    }
    
    return null
  }

  getMusicSuggestions() {
    return [
      'Play top hits on Spotify',
      'Play chill music',
      'Play workout music',
      'Play jazz on Spotify',
      'Play classical music',
      'Play rock music',
      'Play pop music',
      'Play hip hop on Spotify',
      'Play country music',
      'Play electronic music'
    ]
  }

  getYouTubeSuggestions() {
    return [
      'Play music on YouTube',
      'Watch gaming videos',
      'Watch news on YouTube',
      'Watch comedy videos',
      'Watch educational content',
      'Watch sports videos',
      'Watch cooking videos',
      'Watch travel videos',
      'Watch fitness videos',
      'Watch technology videos'
    ]
  }

  getPodcastSuggestions() {
    return [
      'Play news podcasts',
      'Play comedy podcasts',
      'Play business podcasts',
      'Play technology podcasts',
      'Play health podcasts',
      'Play education podcasts',
      'Play true crime podcasts',
      'Play sports podcasts',
      'Play music podcasts',
      'Play science podcasts'
    ]
  }

  getRadioSuggestions() {
    return [
      'Play pop radio',
      'Play rock radio',
      'Play jazz radio',
      'Play classical radio',
      'Play country radio',
      'Play hip hop radio',
      'Play electronic radio',
      'Play news radio',
      'Play sports radio',
      'Play talk radio'
    ]
  }
}

export default new MusicService() 