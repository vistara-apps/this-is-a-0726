import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { TrackAnalysis } from './components/TrackAnalysis'
import { SampleDatabase } from './components/SampleDatabase'
import { ClearanceWorkflow } from './components/ClearanceWorkflow'
import { Subscription } from './components/Subscription'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [user, setUser] = useState({
    userId: '1',
    email: 'artist@example.com',
    subscriptionPlan: 'pro',
    paymentInfo: { status: 'active' }
  })

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'upload':
        return <TrackAnalysis user={user} />
      case 'database':
        return <SampleDatabase />
      case 'clearance':
        return <ClearanceWorkflow user={user} />
      case 'subscription':
        return <Subscription user={user} setUser={setUser} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <AppShell activeSection={activeSection} setActiveSection={setActiveSection} user={user}>
      {renderContent()}
    </AppShell>
  )
}

export default App