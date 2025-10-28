import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { HistoricalChart } from './components/HistoricalChart'
import { AlertsManager } from './components/AlertsManager'
import { WalletProvider } from './components/WalletProvider'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedPair, setSelectedPair] = useState('BTC-USD')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onSelectPair={setSelectedPair} />
      case 'charts':
        return <HistoricalChart pair={selectedPair} />
      case 'alerts':
        return <AlertsManager />
      default:
        return <Dashboard onSelectPair={setSelectedPair} />
    }
  }

  return (
    <WalletProvider>
      <div className="min-h-screen bg-bg gradient-bg">
        <AppShell activeView={activeView} onViewChange={setActiveView}>
          {renderView()}
        </AppShell>
      </div>
    </WalletProvider>
  )
}

export default App