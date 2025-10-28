import { useQuery } from '@tanstack/react-query'

const generateMockHistoricalData = (timeframe) => {
  const now = new Date()
  const data = []
  
  let points, interval, startPrice
  
  switch (timeframe) {
    case '1d':
      points = 24
      interval = 60 * 60 * 1000 // 1 hour
      startPrice = 67000
      break
    case '7d':
      points = 7
      interval = 24 * 60 * 60 * 1000 // 1 day
      startPrice = 65000
      break
    case '30d':
      points = 30
      interval = 24 * 60 * 60 * 1000 // 1 day
      startPrice = 60000
      break
    case '1y':
      points = 12
      interval = 30 * 24 * 60 * 60 * 1000 // 1 month
      startPrice = 45000
      break
    default:
      points = 7
      interval = 24 * 60 * 60 * 1000
      startPrice = 65000
  }
  
  let currentPrice = startPrice
  
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - (i * interval))
    const change = (Math.random() - 0.5) * 0.05 // ±2.5% change
    currentPrice = currentPrice * (1 + change)
    
    data.push({
      time: timeframe === '1d' 
        ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : time.toLocaleDateString([], { month: 'short', day: 'numeric' }),
      price: Math.round(currentPrice),
      timestamp: time.getTime(),
    })
  }
  
  return data
}

const fetchHistoricalData = async (pair, timeframe) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800))
  
  return generateMockHistoricalData(timeframe)
}

export const useHistoricalData = (pair, timeframe) => {
  return useQuery({
    queryKey: ['historicalData', pair, timeframe],
    queryFn: () => fetchHistoricalData(pair, timeframe),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}