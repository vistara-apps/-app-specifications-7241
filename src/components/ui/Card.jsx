import React from 'react'

export const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-surface border border-surface/50 rounded-lg shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}