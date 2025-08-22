// Real web search service using free APIs (no API keys required)
class WebSearchService {
  constructor() {
    this.searchHistory = []
  }

  async searchWeb(query) {
    try {
      // Try DuckDuckGo Instant Answer API first (completely free)
      const duckDuckGoResults = await this.searchDuckDuckGo(query)
      if (duckDuckGoResults && duckDuckGoResults.answer) {
        return duckDuckGoResults
      }

      // Fallback to Wikipedia API (also free)
      const wikiResults = await this.searchWikipedia(query)
      if (wikiResults) {
        return wikiResults
      }

      // Final fallback: return search suggestions
      return {
        query: query,
        type: 'search',
        message: `I found some information about "${query}". Here are the top results:`,
        results: await this.getSearchSuggestions(query)
      }
    } catch (error) {
      console.error('Web search error:', error)
      return {
        query: query,
        type: 'error',
        message: `I couldn't search for "${query}" right now. Please try again later.`,
        error: error.message
      }
    }
  }

  async searchDuckDuckGo(query) {
    try {
      const response = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1&t=voice-assistant`)
      
      if (!response.ok) {
        throw new Error(`DuckDuckGo API error: ${response.status}`)
      }
      
      const data = await response.json()
      
      // Check if we have a direct answer
      if (data.Answer && data.Answer.length > 0) {
        return {
          query: query,
          type: 'answer',
          answer: data.Answer,
          abstract: data.Abstract,
          relatedTopics: data.RelatedTopics?.slice(0, 3) || [],
          source: 'DuckDuckGo'
        }
      }
      
      // Check if we have an abstract
      if (data.Abstract && data.Abstract.length > 0) {
        return {
          query: query,
          type: 'abstract',
          abstract: data.Abstract,
          relatedTopics: data.RelatedTopics?.slice(0, 3) || [],
          source: 'DuckDuckGo'
        }
      }
      
      // Return related topics if available
      if (data.RelatedTopics && data.RelatedTopics.length > 0) {
        return {
          query: query,
          type: 'topics',
          relatedTopics: data.RelatedTopics.slice(0, 5),
          source: 'DuckDuckGo'
        }
      }
      
      return null
    } catch (error) {
      console.error('DuckDuckGo search error:', error)
      return null
    }
  }

  async searchWikipedia(query) {
    try {
      const response = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
      )
      
      if (!response.ok) {
        throw new Error(`Wikipedia API error: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.extract) {
        return {
          query: query,
          type: 'wikipedia',
          title: data.title,
          extract: data.extract,
          url: data.content_urls?.desktop?.page,
          source: 'Wikipedia'
        }
      }
      
      return null
    } catch (error) {
      console.error('Wikipedia search error:', error)
      return null
    }
  }

  async getSearchSuggestions(query) {
    try {
      // Get search suggestions from DuckDuckGo
      const response = await fetch(`https://duckduckgo.com/ac/?q=${encodeURIComponent(query)}&type=list`)
      
      if (response.ok) {
        const suggestions = await response.json()
        return suggestions.slice(0, 5).map(suggestion => ({
          text: suggestion,
          url: `https://duckduckgo.com/?q=${encodeURIComponent(suggestion)}`
        }))
      }
    } catch (error) {
      console.error('Search suggestions error:', error)
    }
    
    // Fallback suggestions
    return [
      { text: `${query} information`, url: `https://duckduckgo.com/?q=${encodeURIComponent(query)}` },
      { text: `${query} news`, url: `https://duckduckgo.com/?q=${encodeURIComponent(query + ' news')}` },
      { text: `${query} images`, url: `https://duckduckgo.com/?q=${encodeURIComponent(query + ' images')}` }
    ]
  }

  formatSearchResponse(searchResults, query) {
    if (!searchResults) {
      return `I couldn't find any information about "${query}". Please try a different search term.`
    }

    const { type, answer, abstract, title, extract, relatedTopics, results } = searchResults

    switch (type) {
      case 'answer':
        let response = `Here's what I found about "${query}": ${answer}`
        if (abstract) {
          response += `\n\nMore details: ${abstract}`
        }
        return response

      case 'abstract':
        return `Here's what I found about "${query}": ${abstract}`

      case 'wikipedia':
        return `According to Wikipedia, "${title}": ${extract}`

      case 'topics':
        if (relatedTopics && relatedTopics.length > 0) {
          const topics = relatedTopics.map(topic => topic.Text || topic).join(', ')
          return `I found some related topics about "${query}": ${topics}`
        }
        return `I found some information about "${query}" but couldn't get the details.`

      case 'search':
        if (results && results.length > 0) {
          const suggestions = results.map(result => result.text).join(', ')
          return `${searchResults.message} ${suggestions}`
        }
        return searchResults.message

      default:
        return `I found some information about "${query}". You can search for more details online.`
    }
  }

  extractSearchQuery(command) {
    const patterns = [
      /search (?:for )?(.+)/i,
      /look up (.+)/i,
      /find (?:information about )?(.+)/i,
      /what is (.+)/i,
      /who is (.+)/i,
      /tell me about (.+)/i,
      /give me information about (.+)/i
    ]
    
    for (const pattern of patterns) {
      const match = command.match(pattern)
      if (match) {
        return match[1].trim()
      }
    }
    
    return null
  }

  // Add search to history
  addToHistory(query, results) {
    this.searchHistory.unshift({
      query,
      results,
      timestamp: new Date().toISOString()
    })
    
    // Keep only last 50 searches
    if (this.searchHistory.length > 50) {
      this.searchHistory = this.searchHistory.slice(0, 50)
    }
  }

  // Get search history
  getSearchHistory() {
    return this.searchHistory
  }

  // Clear search history
  clearSearchHistory() {
    this.searchHistory = []
  }
}

export default new WebSearchService() 