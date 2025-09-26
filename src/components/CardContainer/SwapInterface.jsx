import React from 'react'
import StepIndicator from './StepIndicator'
import SwapCard from './SwapCard'
import './SwapInterface.css'

const SwapInterface = () => {
  return (
    <div className="swap-interface">
      <StepIndicator />
      <SwapCard />
    </div>
  )
}

export default SwapInterface
