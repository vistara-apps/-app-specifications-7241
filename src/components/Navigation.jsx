import React from 'react'
import { BarChart3, Home, Bell } from 'lucide-react'
import { Button } from './ui/Button'

export const Navigation = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'charts', label: 'Charts', icon: BarChart3 },
    { id: 'alerts', label: 'Alerts', icon: Bell },
  ]

  return (
    <nav className="w-16 sm:w-64 bg-surface border-r border-surface/50 flex-shrink-0">
      <div className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          
          return (
            <Button
              key={item.id}
              variant={isActive ? 'primary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="w-5 h-5" />
              <span className="ml-3 hidden sm:block">{item.label}</span>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}