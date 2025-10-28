import React from 'react'

export const Input = ({ 
  className = '', 
  type = 'text',
  ...props 
}) => {
  return (
    <input
      type={type}
      className={`w-full px-3 py-2 bg-surface border border-surface/50 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${className}`}
      {...props}
    />
  )
}