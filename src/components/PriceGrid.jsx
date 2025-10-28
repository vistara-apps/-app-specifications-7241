import React from 'react'
import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { usePriceData } from '../hooks/usePriceData'

export const PriceGrid = ({ onSelectPair }) => {
  const { data: priceData, isLoading } = usePriceData()

  if (isLoading) {
    return (
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-bold text-text-primary mb-4">Multi-Currency BTC Valuation</h3>
          <div className="animate-pulse space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-surface rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-text-primary">Multi-Currency BTC Valuation</h3>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {priceData?.map((currency, index) => {
              const isPositive = currency.change24h >= 0
              const Icon = isPositive ? TrendingUp : TrendingDown
              
              return (
                <div
                  key={currency.symbol}
                  className="p-4 bg-surface/50 hover:bg-surface transition-colors duration-200 rounded-lg cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => onSelectPair(`BTC-${currency.symbol}`)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{currency.flag}</span>
                      <div>
                        <p className="font-medium text-text-primary">{currency.name}</p>
                        <p className="text-sm text-text-secondary">{currency.symbol}</p>
                      </div>
                    </div>
                    <div className={`p-1 rounded ${
                      isPositive ? 'bg-success/10' : 'bg-danger/10'
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        isPositive ? 'text-success' : 'text-danger'
                      }`} />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-text-primary">
                      {currency.symbol === 'XAU' ? 
                        `${currency.price.toFixed(4)} oz` :
                        `${currency.formattedPrice}`
                      }
                    </p>
                    <p className={`text-sm ${
                      isPositive ? 'text-success' : 'text-danger'
                    }`}>
                      {isPositive ? '+' : ''}{currency.change24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Card>
  )
}