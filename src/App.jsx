import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ContentFeed from './components/ContentFeed'
import Analytics from './components/Analytics'
import AIAssistant from './components/AIAssistant'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(true)

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <div className="flex">
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />
        
        <main className="flex-1 overflow-hidden">
          <div className="h-screen overflow-y-auto">
            {activeSection === 'dashboard' && <Dashboard />}
            {activeSection === 'content' && <ContentFeed />}
            {activeSection === 'analytics' && <Analytics />}
            {activeSection === 'ai-assistant' && <AIAssistant />}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App