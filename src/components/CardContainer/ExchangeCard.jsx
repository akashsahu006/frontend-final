import React, { useState } from 'react'
import './ExchangeCard.css'

const ExchangeCard = () => {
  const [amount, setAmount] = useState('7,695.89')

  const handleAmountChange = (e) => {
    setAmount(e.target.value)
  }

  return (
    <div className="exchange-card">
      <div className="card-header">
        <div className="header-row">
          <span className="from-label">From:</span>
          <div className="network-info">
            <span className="network-label">BerEd...8dfg2</span>
            <svg className="network-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 0L16 8L8 16L0 8L8 0Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <div className="selection-row">
          <div className="token-selector">
            <div className="token-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="#F3BA2F"/>
                <path d="M10 4L12.5 6.5L10 9L7.5 6.5L10 4Z" fill="white"/>
                <path d="M4 10L6.5 7.5L9 10L6.5 12.5L4 10Z" fill="white"/>
                <path d="M11 10L13.5 7.5L16 10L13.5 12.5L11 10Z" fill="white"/>
                <path d="M10 11L12.5 13.5L10 16L7.5 13.5L10 11Z" fill="white"/>
              </svg>
            </div>
            <span className="token-name">BNB</span>
            <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          <div className="network-selector">
            <div className="network-icon-container">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="#F3BA2F"/>
                <path d="M10 4L12.5 6.5L10 9L7.5 6.5L10 4Z" fill="white"/>
                <path d="M4 10L6.5 7.5L9 10L6.5 12.5L4 10Z" fill="white"/>
                <path d="M11 10L13.5 7.5L16 10L13.5 12.5L11 10Z" fill="white"/>
                <path d="M10 11L12.5 13.5L10 16L7.5 13.5L10 11Z" fill="white"/>
              </svg>
            </div>
            <span className="network-name">Binance</span>
            <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="amount-section">
        <div className="amount-header">
          <span className="you-send-label">You send:</span>
          <div className="available-info">
            <span className="available-text">Available: 23,489.88</span>
            <span className="max-button">MAX</span>
          </div>
        </div>
        
        <div className="amount-input-container">
          <input 
            type="text" 
            value={amount}
            onChange={handleAmountChange}
            className="amount-input"
          />
          <div className="usd-value">≈$24,345</div>
        </div>
      </div>
    </div>
  )
}

export default ExchangeCard
