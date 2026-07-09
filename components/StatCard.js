"use client";
import React from 'react';

const StatCard = ({ title, value, icon, trend, trendValue, colorClass="accent-primary", delay="0" }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className={`glass-card animate-fade-in delay-${delay}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, margin: 0 }}>{title}</h3>
          <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'white' }}>{value}</p>
        </div>
        <div style={{ 
          background: `rgba(var(--${colorClass}-rgb, 99, 102, 241), 0.15)`,
          padding: '0.6rem',
          borderRadius: '10px',
          color: `var(--${colorClass})`
        }}>
          {icon}
        </div>
      </div>
      
      {trendValue && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}>
          <span style={{ 
            color: isPositive ? 'var(--accent-success)' : 'var(--accent-danger)',
            display: 'flex', alignItems: 'center', fontWeight: 600
          }}>
            {isPositive ? '↑' : '↓'} {trendValue}
          </span>
          <span style={{ color: 'var(--text-tertiary)' }}>vs last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
