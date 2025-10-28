import React, { useState } from 'react'
import { Wallet, LogOut, User } from 'lucide-react'
import { Button } from './ui/Button'
import { useWallet } from './WalletProvider'

export const WalletButton = () => {
  const { isConnected, address, connectWallet, disconnectWallet } = useWallet()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    await connectWallet()
    setIsConnecting(false)
  }

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2">
        <div className="hidden sm:flex items-center space-x-2 bg-surface px-3 py-2 rounded-lg">
          <User className="w-4 h-4 text-primary" />
          <span className="text-sm text-text-primary">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={disconnectWallet}>
          <LogOut className="w-4 h-4" />
          <span className="ml-2 hidden sm:block">Disconnect</span>
        </Button>
      </div>
    )
  }

  return (
    <Button 
      variant="primary" 
      onClick={handleConnect}
      disabled={isConnecting}
    >
      <Wallet className="w-4 h-4" />
      <span className="ml-2">
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </span>
    </Button>
  )
}