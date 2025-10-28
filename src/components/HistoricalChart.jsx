import React, { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Calendar, TrendingUp } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { useHistoricalData } from '../hooks/useHistoricalData'

export const HistoricalChart = ({ pair = 'BTC-USD' }) => {
  const [timeframe, setTimeframe] = useState('7d')
  const { data: chartData, isLoading } = useHistoricalData(pair, timeframe)

  const timeframes = [
    { label: '24H', value: '1d' },
    { label: '7D', value: '7d' },
    { label: '30D', value: '30d' },
    { label: '1Y', value: '1y' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Historical Performance</h2>
          <p className="text-text-secondary">Bitcoin price trends for {pair}</p>
        </div>
        
        <div className="flex items-center space-x-2">
          {timeframes.map((tf) => (
            <Button
              key={tf.value}
              variant={timeframe === tf.value ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setTimeframe(tf.value)}
            >
              {tf.label}
            </Button>
          ))}
        </div>
      </div>

      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-primary">{pair} Price Chart</h3>
            </div>
            <div className="flex items-center space-x-2 text-text-secondary">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{timeframe.toUpperCase()}</span>
            </div>
          </div>

          {isLoading ? (
            <div className="h-96 bg-surface/30 rounded-lg animate-pulse flex items-center justify-center">
              <p className="text-text-secondary">Loading chart data...</p>
            </div>
          ) : (
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(240, 5%, 65%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(240, 5%, 65%)"
                    fontSize={12}
                    tickFormatter={(value) => `$${value.toLocaleString()}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(240, 10%, 8%)',
                      border: '1px solid hsl(240, 5%, 20%)',
                      borderRadius: '8px',
                      color: 'hsl(0, 0%, 98%)'
                    }}
                    labelFormatter={(label) => `Time: ${label}`}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="hsl(142, 76%, 50%)"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: 'hsl(142, 76%, 50%)' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}