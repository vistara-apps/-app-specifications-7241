import React, { createContext, useContext, useState, useEffect } from 'react'

const WalletContext = createContext()

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState('')
  const [user, setUser] = useState(null)

  // Simulate AGW connection for demo purposes
  const connectWallet = async () => {
    try {
      // In real implementation, this would use @abstract-foundation/agw-react
      // For demo, we'll simulate the connection
      setTimeout(() => {
        const mockAddress = '0x' + Math.random().toString(16).substr(2, 40)
        setAddress(mockAddress)
        setIsConnected(true)
        setUser({
          address: mockAddress,
          email: 'demo@example.com',
          preferences: { preferredCurrency: 'USD' }
        })
      }, 1000)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setAddress('')
    setUser(null)
  }

  return (
    <WalletContext.Provider value={{
      isConnected,
      address,
      user,
      connectWallet,
      disconnectWallet
    }}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider')
  }
  return context
}