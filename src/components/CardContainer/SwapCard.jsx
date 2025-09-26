import React, { useState } from 'react'
import './SwapCard.css'

const SwapCard = () => {
  const [openDropdown, setOpenDropdown] = useState(null)
  
  // Dummy data for dropdowns
  const tokenOptions = [
    { symbol: 'BNB', name: 'Binance Coin', icon: 'bnb', color: '#f3ba2f' },
    { symbol: 'ETH', name: 'Ethereum', icon: 'eth', color: '#627eea' },
    { symbol: 'BTC', name: 'Bitcoin', icon: 'btc', color: '#f7931a' },
    { symbol: 'USDT', name: 'Tether', icon: 'usdt', color: '#26a17b' },
    { symbol: 'USDC', name: 'USD Coin', icon: 'usdc', color: '#2775ca' }
  ]
  
  const networkOptions = [
    { name: 'Binance', icon: 'binance', color: '#f3ba2f' },
    { name: 'Ethereum', icon: 'ethereum', color: '#627eea' },
    { name: 'Avalanche', icon: 'avalanche', color: '#e84142' },
    { name: 'Polygon', icon: 'polygon', color: '#8247e5' },
    { name: 'Arbitrum', icon: 'arbitrum', color: '#28a0f0' }
  ]
  
  const [selectedFromToken, setSelectedFromToken] = useState(tokenOptions[0])
  const [selectedFromNetwork, setSelectedFromNetwork] = useState(networkOptions[0])
  const [selectedToToken, setSelectedToToken] = useState(tokenOptions[3])
  const [selectedToNetwork, setSelectedToNetwork] = useState(networkOptions[2])
  
  const handleDropdownToggle = (dropdownId) => {
    setOpenDropdown(openDropdown === dropdownId ? null : dropdownId)
  }
  
  const handleTokenSelect = (token, type) => {
    if (type === 'from') {
      setSelectedFromToken(token)
    } else {
      setSelectedToToken(token)
    }
    setOpenDropdown(null)
  }
  
  const handleNetworkSelect = (network, type) => {
    if (type === 'from') {
      setSelectedFromNetwork(network)
    } else {
      setSelectedToNetwork(network)
    }
    setOpenDropdown(null)
  }
  return (
    <div className="swap-card">
      <div className="swap-header">
        <div className="swap-tabs">
          <button className="tab active">Swap</button>
          <button className="tab">Pool</button>
        </div>
        <div className="swap-actions">
          <button className="action-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M1 4v6h6" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </button>
          <button className="action-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="swap-content">
        <div className="swap-sections-container">
          <div className="swap-section from-section">
            <div className="section-header">
              <span className="section-label">From:</span>
              <div className="section-info">
                <span className="wallet-address">2er6d...8dfg2</span>
                <span className="wallet-icon">N</span>
              </div>
            </div>
            <div className="token-input">
              <div className="token-network-row">
                <div className="token-field">
                  <span className="field-label">Token</span>
                  <div className="dropdown-container">
                    <div className="token-selector" onClick={() => handleDropdownToggle('from-token')}>
                      <div className="token-icon" style={{backgroundColor: selectedFromToken.color}}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" stroke="currentColor" strokeWidth="2" fill="none"/>
                          <polygon points="12,8 18,12 12,16 6,12" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <span className="token-symbol">{selectedFromToken.symbol}</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={`dropdown-icon ${openDropdown === 'from-token' ? 'open' : ''}`}>
                        <polyline points="6,9 12,15 18,9" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    {openDropdown === 'from-token' && (
                      <div className="dropdown-menu">
                        {tokenOptions.map((token, index) => (
                          <div key={index} className="dropdown-item" onClick={() => handleTokenSelect(token, 'from')}>
                            <div className="token-icon" style={{backgroundColor: token.color}}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <polygon points="12,8 18,12 12,16 6,12" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <span className="item-symbol">{token.symbol}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="network-field">
                  <span className="field-label">Network</span>
                  <div className="dropdown-container">
                    <div className="network-selector" onClick={() => handleDropdownToggle('from-network')}>
                      <div className="network-icon" style={{backgroundColor: selectedFromNetwork.color}}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <span className="network-name">{selectedFromNetwork.name}</span>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className={`dropdown-icon ${openDropdown === 'from-network' ? 'open' : ''}`}>
                        <polyline points="6,9 12,15 18,9" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    {openDropdown === 'from-network' && (
                      <div className="dropdown-menu">
                        {networkOptions.map((network, index) => (
                          <div key={index} className="dropdown-item" onClick={() => handleNetworkSelect(network, 'from')}>
                            <div className="network-icon" style={{backgroundColor: network.color}}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <span className="item-symbol">{network.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="amount-section">
                <div className="amount-header">
                  <span className="amount-label">You send:</span>
                  <span className="available">Available: 23,489.89 <span className="max-highlight">MAX</span></span>
                </div>
                <div className="amount-display">
                  <span className="amount-value">7,695.89</span>
                  <span className="amount-usd">≈$24.345</span>
                </div>
              </div>
            </div>
          </div>

          <div className="swap-center">
            <div className="swap-button-container">
              <button className="swap-button">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12h18" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M8 8l-4 4 4 4" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M16 8l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="swap-section to-section">
            <div className="section-header">
              <span className="section-label">To:</span>
              <div className="section-info">
                <span className="wallet-address">0xe5d...85bde</span>
                <div className="metamask-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor"/>
                    <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="8" cy="8" r="1" fill="currentColor"/>
                    <circle cx="16" cy="8" r="1" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>
            <div className="token-input">
              <div className="token-network-row">
                <div className="token-field">
                  <span className="field-label">Token</span>
                  <div className="dropdown-container">
                    <div className="token-selector" onClick={() => handleDropdownToggle('to-token')}>
                      <div className="token-icon" style={{backgroundColor: selectedToToken.color}}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                          <path d="M8,12h8" stroke="currentColor" strokeWidth="2" fill="none"/>
                          <path d="M12,8v8" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <span className="token-symbol">{selectedToToken.symbol}</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={`dropdown-icon ${openDropdown === 'to-token' ? 'open' : ''}`}>
                        <polyline points="6,9 12,15 18,9" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    {openDropdown === 'to-token' && (
                      <div className="dropdown-menu">
                        {tokenOptions.map((token, index) => (
                          <div key={index} className="dropdown-item" onClick={() => handleTokenSelect(token, 'to')}>
                            <div className="token-icon" style={{backgroundColor: token.color}}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <path d="M8,12h8" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <path d="M12,8v8" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <span className="item-symbol">{token.symbol}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="network-field">
                  <span className="field-label">Network</span>
                  <div className="dropdown-container">
                    <div className="network-selector" onClick={() => handleDropdownToggle('to-network')}>
                      <div className="network-icon" style={{backgroundColor: selectedToNetwork.color}}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <polygon points="12,2 22,20 2,20" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <span className="network-name">{selectedToNetwork.name}</span>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className={`dropdown-icon ${openDropdown === 'to-network' ? 'open' : ''}`}>
                        <polyline points="6,9 12,15 18,9" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    {openDropdown === 'to-network' && (
                      <div className="dropdown-menu">
                        {networkOptions.map((network, index) => (
                          <div key={index} className="dropdown-item" onClick={() => handleNetworkSelect(network, 'to')}>
                            <div className="network-icon" style={{backgroundColor: network.color}}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <polygon points="12,2 22,20 2,20" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <span className="item-symbol">{network.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="amount-section">
                <div className="amount-header">
                  <span className="amount-label">You receive:</span>
                  <span className="available">Balance: 7,575.93</span>
                </div>
                <div className="amount-display">
                  <span className="amount-value">83,924.43</span>
                  <span className="amount-usd">≈$23.827</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="swap-details">
          <div className="rate-info">
            <span className="rate-text">1 BNB = 35.573989 USDT</span>
            <span className="rate-change">▲ 5.62% (24H)</span>
          </div>
          <div className="rate-note">Rate is for reference only. Updated just now</div>
        </div>

        <button className="select-route-btn">
          Select Route
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <polyline points="9,18 15,12 9,6" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default SwapCard
