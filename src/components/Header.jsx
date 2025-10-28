import React from 'react'
import { Bitcoin, Bell } from 'lucide-react'
import { WalletButton } from './WalletButton'
import { Button } from './ui/Button'

export const Header = () => {
  return (
    <header className="bg-surface border-b border-surface/50 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Bitcoin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">BTC Global Insight</h1>
              <p className="text-xs text-text-secondary hidden sm:block">Real-time Bitcoin Intelligence</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Bell className="w-4 h-4" />
            </Button>
            <WalletButton />
          </div>
        </div>
      </div>
    </header>
  )
}