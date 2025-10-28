import { useQuery } from '@tanstack/react-query'

// Mock data for demonstration - in production this would use CoinGecko API
const mockPriceData = [
  {
    symbol: 'USD',
    name: 'US Dollar',
    flag: '🇺🇸',
    price: 67250.42,
    formattedPrice: '$67,250.42',
    change24h: 2.45,
  },
  {
    symbol: 'EUR',
    name: 'Euro',
    flag: '🇪🇺',
    price: 61890.15,
    formattedPrice: '€61,890.15',
    change24h: 1.87,
  },
  {
    symbol: 'GBP',
    name: 'British Pound',
    flag: '🇬🇧',
    price: 53420.80,
    formattedPrice: '£53,420.80',
    change24h: 2.12,
  },
  {
    symbol: 'JPY',
    name: 'Japanese Yen',
    flag: '🇯🇵',
    price: 9876543,
    formattedPrice: '¥9,876,543',
    change24h: 1.95,
  },
  {
    symbol: 'CNY',
    name: 'Chinese Yuan',
    flag: '🇨🇳',
    price: 487650,
    formattedPrice: '¥487,650',
    change24h: 2.34,
  },
  {
    symbol: 'INR',
    name: 'Indian Rupee',
    flag: '🇮🇳',
    price: 5598750,
    formattedPrice: '₹55,98,750',
    change24h: 2.78,
  },
  {
    symbol: 'AUD',
    name: 'Australian Dollar',
    flag: '🇦🇺',
    price: 103450.25,
    formattedPrice: 'A$103,450.25',
    change24h: 1.65,
  },
  {
    symbol: 'CAD',
    name: 'Canadian Dollar',
    flag: '🇨🇦',
    price: 92340.80,
    formattedPrice: 'C$92,340.80',
    change24h: 2.01,
  },
  {
    symbol: 'BRL',
    name: 'Brazilian Real',
    flag: '🇧🇷',
    price: 366780,
    formattedPrice: 'R$366,780',
    change24h: 3.45,
  },
  {
    symbol: 'XAU',
    name: 'Gold',
    flag: '🥇',
    price: 33.2156,
    formattedPrice: '33.22 oz',
    change24h: 0.87,
  },
]

const fetchPriceData = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Add some random variation to simulate real-time updates
  return mockPriceData.map(item => ({
    ...item,
    price: item.price * (1 + (Math.random() - 0.5) * 0.001),
    change24h: item.change24h + (Math.random() - 0.5) * 0.5,
  }))
}

export const usePriceData = () => {
  return useQuery({
    queryKey: ['priceData'],
    queryFn: fetchPriceData,
    refetchInterval: 30000, // Refetch every 30 seconds
  })
}