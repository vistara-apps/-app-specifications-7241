import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Card } from './ui/Card'
import { usePriceData } from '../hooks/usePriceData'

export const TopPerformers = () => {
  const { data: priceData } = usePriceData()

  if (!priceData) {
    return (
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-bold text-text-primary mb-4">Top Performers</h3>
          <div className="animate-pulse space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-surface rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  const sorted = [...priceData].sort((a, b) => Math.abs(b.change24h) - Math.abs(a.change24h))
  const topPerformers = sorted.slice(0, 5)

  return (
    <Card>
      <div className="p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Top Movers (24h)</h3>
        <div className="space-y-3">
          {topPerformers.map((currency, index) => {
            const isPositive = currency.change24h >= 0
            const Icon = isPositive ? TrendingUp : TrendingDown
            
            return (
              <div
                key={currency.symbol}
                className="flex items-center justify-between p-3 bg-surface/30 rounded-lg animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{currency.flag}</span>
                  <div>
                    <p className="font-medium text-text-primary text-sm">{currency.symbol}</p>
                    <p className="text-xs text-text-secondary">{currency.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${
                    isPositive ? 'text-success' : 'text-danger'
                  }`}>
                    {isPositive ? '+' : ''}{currency.change24h.toFixed(2)}%
                  </span>
                  <Icon className={`w-4 h-4 ${
                    isPositive ? 'text-success' : 'text-danger'
                  }`} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}