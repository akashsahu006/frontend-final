import React from 'react'
import Header from './components/CardContainer/Header'
import SwapInterface from './components/CardContainer/SwapInterface'
import Footer from './components/CardContainer/Footer'
import Background from './components/CardContainer/Background'
import './App.css'

function App() {
  return (
    <div className="app">
      <Background />
      <div className="app-content">
        <Header />
        <main className="main-content">
          <SwapInterface />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
