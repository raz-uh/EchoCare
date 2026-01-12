import { useState, useEffect } from 'react'

type Message = {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  flag?: 'warning' | 'alert'
}

type ButtonState = 'idle' | 'listening' | 'speaking'

export default function Conversation() {
  console.log('Conversation component rendered')
  const [messages, setMessages] = useState<Message[]>([])
  const [buttonState, setButtonState] = useState<ButtonState>('idle')
  const [transcription, setTranscription] = useState('')
  const [recognition, setRecognition] = useState<any>(null)
  const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null)
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null)
  const [silentSource, setSilentSource] = useState<AudioBufferSourceNode | null>(null)
  const [textInput, setTextInput] = useState('')

  // Initialize recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const rec = new (window as any).webkitSpeechRecognition()
      rec.continuous = false
      rec.interimResults = false
      rec.lang = 'en-US'

      rec.onstart = () => {
        console.log('Speech recognition started')
        setButtonState('listening')
        // Start silent audio to prevent system suspension
        if (!audioContext) {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
          setAudioContext(ctx)
          if (ctx.state === 'suspended') {
            ctx.resume().then(() => {
              console.log('AudioContext resumed')
              startSilentAudio(ctx)
            })
          } else {
            startSilentAudio(ctx)
          }
        }

        function startSilentAudio(ctx: AudioContext) {
          const buffer = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate)
          const source = ctx.createBufferSource()
          source.buffer = buffer
          source.loop = true
          source.connect(ctx.destination)
          source.start()
          setSilentSource(source)
          console.log('Silent audio started to prevent suspension')
        }
      }
      rec.onresult = (e: any) => {
        const text = e.results[0][0].transcript
        console.log('Speech result:', text)
        setTranscription(text)
      }
      rec.onend = () => {
        console.log('Speech recognition ended')
        setButtonState('idle')
        // Stop silent audio
        if (silentSource) {
          silentSource.stop()
          setSilentSource(null)
          console.log('Silent audio stopped')
        }
        if (audioContext && audioContext.state !== 'closed') {
          audioContext.close()
          setAudioContext(null)
        }
        if (transcription) {
          sendToChat(transcription)
        }
        setTranscription('')
      }
      rec.onerror = (e: any) => {
        console.error('Speech recognition error:', e)
        setButtonState('idle')
      }
      setRecognition(rec)
    } else {
      console.error('Web Speech API not supported')
    }
  }, [transcription])

  const sendToChat = async (text: string) => {
    try {
      console.log('Sending to AI:', text)
      // Context-aware AI responses (using mock for demo - replace with real Nexos API when available)
      let aiResponse = "Hello! I'm EchoCare, your AI healthcare companion. How can I help you with your health today?"
      const lowerText = text.toLowerCase()

      if (lowerText.includes('hi') || lowerText.includes('hello')) {
        aiResponse = "Hello! I'm EchoCare, your AI healthcare companion. How are you feeling today? On a scale of 1-10, what's your pain level?"
      } else if (lowerText.includes('back') || lowerText.includes('pain')) {
        aiResponse = "I understand you're experiencing back pain. On a scale of 1-10, how severe is your pain? Have you noticed any specific triggers or patterns?"
      } else if (lowerText.includes('cold') || lowerText.includes('flu') || lowerText.includes('safe')) {
        aiResponse = "For common cold prevention: Wash hands frequently, avoid touching your face, stay hydrated, and get adequate rest. If symptoms persist, consult a healthcare provider."
      } else if (lowerText.includes('medication') || lowerText.includes('medicine')) {
        aiResponse = "Remember to take your medications as prescribed. Have you been consistent with your medication schedule? I can help you track adherence."
      } else if (lowerText.includes('yes') || lowerText.includes('having')) {
        aiResponse = "Thank you for sharing that. It's important to monitor your symptoms closely. Is there anything specific you'd like to discuss about your health today?"
      } else {
        const generalResponses = [
          "I understand you're experiencing some discomfort. Can you tell me more about your symptoms?",
          "I'm here to help you manage your health. Remember, I'm not a substitute for professional medical advice, but I can assist with tracking your symptoms.",
          "Thank you for sharing that. How long have you been experiencing these symptoms?"
        ]
        aiResponse = generalResponses[Math.floor(Math.random() * generalResponses.length)]
      }

      console.log('AI Response:', aiResponse)
      console.log('Mock AI Response:', aiResponse)
      console.log('AI Response:', aiResponse)

      // Analyze for flags
      let flag: 'warning' | 'alert' | undefined
      const lower = aiResponse.toLowerCase()
      if (lower.includes('severe') || lower.includes('chest pain') || lower.includes('bleeding') || lower.includes('dizzy') || lower.includes('fever')) {
        flag = 'alert'
      } else if (lower.includes('pain') || lower.includes('symptoms')) {
        flag = 'warning'
      }

      // Add messages first
      const newMessages = [
        ...messages,
        { role: 'user' as const, content: text, timestamp: new Date() },
        { role: 'assistant' as const, content: aiResponse, timestamp: new Date(), flag }
      ]
      setMessages(newMessages)
      localStorage.setItem('messages', JSON.stringify(newMessages))

      // Use ElevenLabs TTS
      try {
        const ttsResponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': import.meta.env.VITE_ELEVENLABS_API_KEY
          },
          body: JSON.stringify({
            text: aiResponse,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.5
            }
          })
        })

        if (!ttsResponse.ok) {
          throw new Error(`ElevenLabs TTS error: ${ttsResponse.status}`)
        }

        const audioBlob = await ttsResponse.blob()
        const audioUrl = URL.createObjectURL(audioBlob)
        const audio = new Audio(audioUrl)
        setButtonState('speaking')
        audio.onended = () => setButtonState('idle')
        audio.play()
      } catch (ttsError) {
        console.error('ElevenLabs TTS failed:', ttsError)
        // Fallback to browser TTS
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(aiResponse)
          utterance.onstart = () => setButtonState('speaking')
          utterance.onend = () => setButtonState('idle')
          window.speechSynthesis.speak(utterance)
        } else {
          setButtonState('idle')
        }
      }
    } catch (error) {
      console.error('Error in conversation:', error)
      console.error('Error details:', (error as Error).message, (error as Error).stack)
      // Fallback to mock response if AI fails
      const mockResponse = "I'm sorry, I'm having trouble connecting right now. Please try again or contact your healthcare provider."
      setMessages(prev => [...prev, { role: 'assistant', content: mockResponse, timestamp: new Date() }])
      setButtonState('idle')
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem('messages')
    if (saved) {
      setMessages(JSON.parse(saved).map((msg: any) => ({ ...msg, timestamp: new Date(msg.timestamp) })))
    }
  }, [])

  const handleButtonClick = () => {
    console.log('Button clicked, state:', buttonState)
    if (buttonState === 'listening') {
      console.log('Stopping recognition')
      recognition.stop()
    } else if (buttonState === 'idle') {
      console.log('Starting recognition')
      // Ensure audio context is active
      if (!audioContext) {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
        setAudioContext(ctx)
        if (ctx.state === 'suspended') {
          ctx.resume().then(() => {
            console.log('AudioContext resumed on button click')
            startRecognition()
          })
        } else {
          startRecognition()
        }
      } else {
        startRecognition()
      }
    }
  }

  const startRecognition = () => {
    try {
      recognition.start()
    } catch (e) {
      console.error('Error starting recognition:', e)
    }
  }

  const handleTextSend = () => {
    if (textInput.trim()) {
      sendToChat(textInput.trim())
      setTextInput('')
    }
  }

  return (
    <div className="min-h-screen bg-cream p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-sage mb-4">EchoCare Conversation</h1>
        <div className="bg-white p-6 rounded-lg shadow-md mb-4">
          <p className="mb-4">Welcome to your AI healthcare companion. Click the button below to start speaking, or type your message.</p>

          {/* Transcription display */}
          {transcription && <div className="mb-2 text-gray-600 p-2 bg-gray-100 rounded">You said: {transcription}</div>}

          {/* Message display */}
          <div className="h-64 overflow-y-auto mb-4 border rounded p-2">
            {messages.length === 0 && <p className="text-gray-500">No messages yet. Start a conversation!</p>}
            {messages.map((msg, i) => (
              <div key={i} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <span className={`inline-block p-2 rounded max-w-xs ${msg.role === 'user' ? 'bg-sage text-white' : 'bg-gray-200'}`}>
                  {msg.content}
                </span>
                {msg.flag && <span className={`ml-2 text-sm ${msg.flag === 'alert' ? 'text-red-500' : 'text-yellow-500'}`}>{msg.flag}</span>}
              </div>
            ))}
          </div>

          {/* Voice button */}
          <div className="flex justify-center">
            <button
              className={`rounded-full w-24 h-24 text-white text-2xl font-bold transition-all ${buttonState === 'listening' ? 'bg-red-500 animate-pulse-ring' : buttonState === 'speaking' ? 'bg-blue-500 animate-voice-wave' : 'bg-sage hover:bg-sage/90'}`}
              onClick={handleButtonClick}
              disabled={buttonState === 'speaking'}
            >
              {buttonState === 'listening' ? '🎤' : buttonState === 'speaking' ? '🔊' : '▶️'}
            </button>
          </div>

          {/* Text input */}
          <div className="mt-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTextSend()}
                placeholder="Type your message..."
                className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-sage"
                disabled={buttonState === 'speaking'}
              />
              <button
                onClick={handleTextSend}
                disabled={!textInput.trim() || buttonState === 'speaking'}
                className="px-4 py-2 bg-sage text-white rounded hover:bg-sage/90 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>

          <p className="text-center mt-4 text-sm text-gray-600">
            Status: {buttonState} | {!recognition ? 'Speech API not available' : 'Ready'}
          </p>
        </div>
      </div>
    </div>
  )
}