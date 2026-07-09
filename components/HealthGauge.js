"use client";
import React, { useEffect, useState } from 'react';

const HealthGauge = ({ score }) => {
  const [currentScore, setCurrentScore] = useState(0);
  
  useEffect(() => {
    // Animate score from 0 to target
    const duration = 1500;
    const steps = 60;
    const stepTime = Math.abs(Math.floor(duration / steps));
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep += 1;
      const progress = currentStep / steps;
      // Easing function (easeOutCubic)
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCurrentScore(Math.floor(easeProgress * score));
      
      if (currentStep >= steps) {
        setCurrentScore(score);
        clearInterval(timer);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [score]);

  // Determine color based on score
  let color = 'var(--accent-success)';
  let grade = 'Excellent';
  
  if (score < 40) {
    color = 'var(--accent-danger)';
    grade = 'Poor';
  } else if (score < 60) {
    color = 'var(--accent-warning)';
    grade = 'Average';
  } else if (score < 80) {
    color = 'var(--accent-info)';
    grade = 'Good';
  }

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  return (
    <div className="glass-card animate-fade-in delay-200" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <h3 style={{ width: '100%', textAlign: 'center', fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 500 }}>
        Financial Health Score
      </h3>
      
      <div style={{ position: 'relative', width: '160px', height: '160px' }}>
        {/* Background Circle */}
        <svg fill="none" viewBox="0 0 160 160" width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="80" cy="80" r={radius}
            stroke="var(--border-color)"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Progress Circle (Animated) */}
          <circle
            cx="80" cy="80" r={radius}
            stroke={color}
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.1s linear, stroke 0.5s ease' }}
          />
        </svg>
        
        {/* Center Text */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, color: 'white' }}>{currentScore}</span>
          <span style={{ fontSize: '0.85rem', color: color, fontWeight: 600, marginTop: '5px' }}>{grade}</span>
        </div>
      </div>
      
      <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-tertiary)', textAlign: 'center', maxWidth: '80%' }}>
        Based on your savings rate, debt usage, and portfolio diversity.
      </p>
    </div>
  );
};

export default HealthGauge;
