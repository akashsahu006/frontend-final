import React from 'react'
import './StepIndicator.css'

const StepIndicator = () => {
  return (
    <div className="step-indicator">
      <div className="step active">
        <span className="step-number">1</span>
        <span className="step-text">Select tokens</span>
      </div>
      <div className="step">
        <span className="step-number">2</span>
        <span className="step-text">Review</span>
      </div>
      <div className="step">
        <span className="step-number">3</span>
        <span className="step-text">Confirm</span>
      </div>
      <div className="step">
        <span className="step-number">4</span>
        <span className="step-text">Complete</span>
      </div>
    </div>
  )
}

export default StepIndicator
