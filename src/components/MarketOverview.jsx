import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, Clock } from 'lucide-react'
import { Card } from './ui/Card'
import { usePriceData } from '../hooks/usePriceData'

export const MarketOverview = () => {
  const { data: priceData, isLoading } = usePriceData()
  
  if (isLoading || !priceData) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <div className="h-20 bg-surface rounded"></div>
          </Card>
        ))}
      </div>
    )
  }

  const btcUsd = priceData.find(p => p.symbol === 'USD')
  const change24h = btcUsd?.change24h || 0
  const isPositive = change24h >= 0

  const stats = [
    {
      label: 'BTC Price (USD)',
      value: btcUsd ? `$${btcUsd.price.toLocaleString()}` : 'Loading...',
      icon: DollarSign,
      change: change24h,
    },
    {
      label: '24h Change',
      value: `${isPositive ? '+' : ''}${change24h.toFixed(2)}%`,
      icon: isPositive ? TrendingUp : TrendingDown,
      isChange: true,
      isPositive,
    },
    {
      label: 'Market Cap',
      value: '$1.2T',
      icon: TrendingUp,
    },
    {
      label: 'Last Updated',
      value: new Date().toLocaleTimeString(),
      icon: Clock,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
                <p className={`text-xl font-bold ${
                  stat.isChange
                    ? stat.isPositive
                      ? 'text-success'
                      : 'text-danger'
                    : 'text-text-primary'
                }`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.isChange && stat.isPositive
                  ? 'bg-success/10'
                  : stat.isChange && !stat.isPositive
                  ? 'bg-danger/10'
                  : 'bg-primary/10'
              }`}>
                <Icon className={`w-6 h-6 ${
                  stat.isChange && stat.isPositive
                    ? 'text-success'
                    : stat.isChange && !stat.isPositive
                    ? 'text-danger'
                    : 'text-primary'
                }`} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}