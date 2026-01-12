import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAccessibility } from '@/contexts/AccessibilityContext'

export default function Landing() {
  const { largeText, toggleLargeText } = useAccessibility()
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="p-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sage">EchoCare</h1>
        <div className="flex gap-2">
          <Link to="/history">
            <Button variant="outline">History</Button>
          </Link>
          <Button variant="outline" onClick={toggleLargeText}>{largeText ? 'Normal Text' : 'Large Text'}</Button> {/* TODO: toggle */}
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-sage mb-4">Your AI Healthcare Companion</h2>
          <p className="text-lg text-gray-700 mb-6">Voice-powered check-ins for post-operative care</p>
          <Link to="/conversation">
            <Button size="lg" className="bg-sage text-white hover:bg-sage/90">Start Conversation</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Voice Interaction</h3>
            <p className="text-gray-600">Natural speech recognition and response</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Health Monitoring</h3>
            <p className="text-gray-600">Track symptoms and medication adherence</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-sage mb-2">Accessible Design</h3>
            <p className="text-gray-600">Designed for elderly users with large text and voice</p>
          </div>
        </div>
      </main>
    </div>
  )
}