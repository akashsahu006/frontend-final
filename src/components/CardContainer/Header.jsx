import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-text">MEGA</span>
          <span className="logo-text-light">SWAP</span>
        </div>
      </div>
      <div className="header-right">
        <button className="header-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
          History
        </button>
        <div className="wallet-info">
          <span className="wallet-label">N</span>
          <span className="wallet-address">2er6d...8dfg2</span>
        </div>
        <div className="wallet-info">
          <span className="wallet-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </span>
          <span className="wallet-address">0xe5d...85bde</span>
        </div>
      </div>
    </header>
  )
}

export default Header
