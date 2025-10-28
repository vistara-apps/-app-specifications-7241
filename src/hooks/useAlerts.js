import { useState, useEffect } from 'react'
import { useWallet } from '../components/WalletProvider'

export const useAlerts = () => {
  const { user } = useWallet()
  const [alerts, setAlerts] = useState([])

  // Load alerts from localStorage on mount
  useEffect(() => {
    if (user?.address) {
      const stored = localStorage.getItem(`alerts_${user.address}`)
      if (stored) {
        setAlerts(JSON.parse(stored))
      }
    }
  }, [user?.address])

  // Save alerts to localStorage whenever they change
  useEffect(() => {
    if (user?.address) {
      localStorage.setItem(`alerts_${user.address}`, JSON.stringify(alerts))
    }
  }, [alerts, user?.address])

  const addAlert = (alertData) => {
    const newAlert = {
      id: Date.now().toString(),
      userId: user?.address,
      currencyId: alertData.currency,
      thresholdPrice: alertData.price,
      direction: alertData.direction,
      status: 'active',
      notificationMethod: 'dapp',
      createdAt: Date.now(),
    }
    
    setAlerts(prev => [...prev, newAlert])
  }

  const removeAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  const updateAlert = (alertId, updates) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, ...updates } : alert
    ))
  }

  return {
    alerts,
    addAlert,
    removeAlert,
    updateAlert,
  }
}