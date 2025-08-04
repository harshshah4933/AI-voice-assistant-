import { useState, useEffect } from 'react'

export const useVoiceRecognition = (onCommand, language = 'en-US') => {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const [transcript, setTranscript] = useState('')

  // Language mapping for better support
  const languageMap = {
    'en': 'en-US',
    'en-US': 'en-US',
    'hi': 'hi-IN',
    'hi-IN': 'hi-IN',
    'gu': 'gu-IN',
    'gu-IN': 'gu-IN',
    'hindi': 'hi-IN',
    'gujarati': 'gu-IN',
    'english': 'en-US'
  }

  const currentLanguage = languageMap[language] || 'en-US'

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = currentLanguage
      
      recognitionInstance.onstart = () => {
        console.log(`Voice recognition started in ${currentLanguage}`)
        setIsListening(true)
      }
      
      recognitionInstance.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }
        
        setTranscript(finalTranscript || interimTranscript)
        
        if (finalTranscript) {
          onCommand(finalTranscript)
          setTranscript('')
        }
      }
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }
      
      recognitionInstance.onend = () => {
        console.log('Voice recognition ended')
        setIsListening(false)
      }
      
      setRecognition(recognitionInstance)
      setIsSupported(true)
    } else {
      setIsSupported(false)
    }
  }, [onCommand, currentLanguage])

  const toggleListening = () => {
    if (!isSupported || !recognition) return
    
    if (isListening) {
      recognition.stop()
    } else {
      recognition.start()
    }
  }

  const changeLanguage = (newLanguage) => {
    if (recognition) {
      recognition.lang = languageMap[newLanguage] || 'en-US'
    }
  }

  return {
    isListening,
    isSupported,
    transcript,
    toggleListening,
    changeLanguage,
    currentLanguage
  }
} 