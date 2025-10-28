import React, { useState } from 'react'
import { Plus, Bell, Trash2, Edit } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { useWallet } from './WalletProvider'
import { useAlerts } from '../hooks/useAlerts'

export const AlertsManager = () => {
  const { isConnected } = useWallet()
  const { alerts, addAlert, removeAlert, updateAlert } = useAlerts()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    currency: 'USD',
    price: '',
    direction: 'above'
  })

  const currencies = [
    { symbol: 'USD', name: 'US Dollar' },
    { symbol: 'EUR', name: 'Euro' },
    { symbol: 'GBP', name: 'British Pound' },
    { symbol: 'JPY', name: 'Japanese Yen' },
    { symbol: 'XAU', name: 'Gold' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.price) return

    addAlert({
      currency: formData.currency,
      price: parseFloat(formData.price),
      direction: formData.direction,
    })

    setFormData({ currency: 'USD', price: '', direction: 'above' })
    setShowCreateForm(false)
  }

  if (!isConnected) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Price Alerts</h2>
          <p className="text-text-secondary">Set custom alerts for Bitcoin price movements</p>
        </div>

        <Card>
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold text-text-primary mb-2">Connect Wallet to Create Alerts</h3>
            <p className="text-text-secondary">Connect your Abstract Global Wallet to create and manage price alerts.</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Price Alerts</h2>
          <p className="text-text-secondary">Manage your Bitcoin price notifications</p>
        </div>
        
        <Button 
          variant="primary" 
          onClick={() => setShowCreateForm(true)}
          disabled={showCreateForm}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Alert
        </Button>
      </div>

      {showCreateForm && (
        <Card className="animate-slide-up">
          <div className="p-6">
            <h3 className="text-lg font-bold text-text-primary mb-4">Create New Alert</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Currency
                  </label>
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    className="w-full px-3 py-2 bg-surface border border-surface/50 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {currencies.map((currency) => (
                      <option key={currency.symbol} value={currency.symbol}>
                        {currency.name} ({currency.symbol})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Direction
                  </label>
                  <select
                    value={formData.direction}
                    onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                    className="w-full px-3 py-2 bg-surface border border-surface/50 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="above">Above</option>
                    <option value="below">Below</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Price Target
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Create Alert
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      <Card>
        <div className="p-6">
          <h3 className="text-lg font-bold text-text-primary mb-4">Active Alerts</h3>
          
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary">No alerts configured yet</p>
              <p className="text-sm text-text-secondary mt-1">Create your first alert to get notified of price movements</p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-4 bg-surface/30 rounded-lg animate-slide-up"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Bell className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">
                        BTC {alert.direction} {alert.currency === 'XAU' ? `${alert.price} oz` : `$${alert.price.toLocaleString()}`}
                      </p>
                      <p className="text-sm text-text-secondary">
                        {alert.currency} • Created {new Date(alert.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.status === 'active' 
                        ? 'bg-success/10 text-success'
                        : alert.status === 'triggered'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-text-secondary/10 text-text-secondary'
                    }`}>
                      {alert.status}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAlert(alert.id)}
                    >
                      <Trash2 className="w-4 h-4 text-danger" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}