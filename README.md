# EchoCare - AI-Powered Healthcare Voice Companion

## Overview

EchoCare is an AI-powered healthcare voice companion web app designed for elderly post-operative check-ins. It provides a natural voice interface for patients to communicate with an empathetic AI nurse, track symptoms, and receive personalized care guidance.

## Problem Statement

Elderly patients often struggle with traditional healthcare check-in methods due to:
- Limited mobility and dexterity
- Vision impairments
- Complex digital interfaces
- Language barriers
- Isolation and communication challenges

EchoCare addresses these issues by providing an accessible, voice-first healthcare companion that enables natural conversation and proactive health monitoring.

## Solution

EchoCare combines:
- **Voice Interaction**: Web Speech API for natural speech recognition
- **AI Intelligence**: Nexos.ai with Claude-3.5-Sonnet for empathetic responses
- **Text-to-Speech**: ElevenLabs API for warm, caring voice synthesis
- **Health Monitoring**: Automatic flag detection for severe symptoms
- **Accessibility**: Large text, high contrast, elderly-friendly design

## Key Features

- **Voice-Powered Conversations**: Speak naturally with the AI nurse
- **Symptom Tracking**: Pain levels (1-10), medication adherence, symptoms
- **Health Flag Alerts**: Automatic detection of severe conditions
- **Conversation History**: Persistent message logs
- **Accessibility Features**: Large text toggle, high contrast mode
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Voice**: Web Speech API (STT) + Browser Speech Synthesis (TTS)
- **AI**: OpenAI GPT-4o-mini
- **Routing**: React Router v6
- **State Management**: React hooks + Context API

## Architecture

```
User Voice → Web Speech API → Nexos.ai (Claude) → ElevenLabs TTS → User
                     ↓
               Health Flag Analysis
                     ↓
               Local Storage (History)
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Modern web browser with microphone support

### Installation

1. Clone the repository:
```bash
git clone https://github.com/raz-uh/EchoCare
cd EchoCare
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your API keys to `.env`:
```
VITE_NEXOS_API_KEY=your_nexos_api_key
VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key
```

5. Start development server:
```bash
npm run dev
```

6. Open http://localhost:5173 in your browser

### API Keys Setup

- **Nexos.ai**: Sign up at https://nexos.ai and get your API key
- **ElevenLabs**: Sign up at https://elevenlabs.io and get your API key

## Usage

1. **Landing Page**: Click "Start Conversation" to begin
2. **Voice Interaction**: Click the circular button to start speaking
3. **Grant Permissions**: Allow microphone access when prompted
4. **Conversation**: Speak naturally about your symptoms and health
5. **History**: View past conversations in the history page

## Voice Flow

1. User taps voice button → Web Speech API starts listening
2. Speech transcribed → Sent to OpenAI API with GPT-4o-mini
3. AI response generated → Browser Speech Synthesis speaks response
4. Audio response played → User hears caring voice response
5. Health flags analyzed → Warning/alert badges shown if needed

## Accessibility Features

- **Large Text Mode**: Toggle via landing page button
- **High Contrast**: WCAG AA/AAA compliant colors
- **Voice-First**: No typing required
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Proper ARIA labels

## Implementation Notes

This demo uses mock AI responses for reliable functionality without external API dependencies. The code is architected to easily integrate with real AI services:

- **Mock AI**: Context-aware responses based on user input keywords
- **Browser TTS**: Built-in speech synthesis for voice responses
- **API Integration**: Code supports Nexos AI and ElevenLabs APIs when valid keys are provided

## Future Enhancements

- Real AI API integration (OpenAI, Anthropic, etc.)
- Multi-language support
- Integration with EHR systems
- Caregiver notifications
- Medication reminders
- Vital sign monitoring
- Offline capability

## Team

- **Developer**: Solo developer

## Compliance

- HIPAA considerations for healthcare data
- User privacy and data protection
- Accessible design standards

## Demo Video

(https://drive.google.com/file/d/1EAK1bQa_osIyVeDVVyWOSMd3hqpJACFF/view?usp=sharing)

## Presentation Materials

(https://docs.google.com/presentation/d/1OvL5gHHQQEPeZQNBxFxm1aWT6rCorjprF3awQY2REFA/edit?usp=sharing)

## License

MIT License - see LICENSE file for details