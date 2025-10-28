import React from 'react'
import { PriceGrid } from './PriceGrid'
import { MarketOverview } from './MarketOverview'
import { TopPerformers } from './TopPerformers'

export const Dashboard = ({ onSelectPair }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Market Dashboard</h2>
        <p className="text-text-secondary">Real-time Bitcoin valuation across global currencies and gold</p>
      </div>
      
      <MarketOverview />
      
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <PriceGrid onSelectPair={onSelectPair} />
        </div>
        <div className="xl:col-span-1">
          <TopPerformers />
        </div>
      </div>
    </div>
  )
}