"use client";
import React, { useState, useEffect } from 'react';
import { Target, Calendar as Cal, CheckCircle } from 'lucide-react';

export default function Goals() {
  const [data, setData] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeout(() => {
      setData({
        goals: [
          {
            id: 1, title: "Buy a Car (Tata Nexon)", current: 150000, target: 1000000, 
            deadline: "2025-11-20", priority: "high",
            ai_insight: "You need to save ₹35,400 monthly to hit your deadline. Currently, your average saving is ₹45,000, so you are well on track!"
          },
          {
            id: 2, title: "Emergency Fund", current: 120000, target: 200000, 
            deadline: "2024-06-01", priority: "critical",
            ai_insight: "You only need ₹80,000 more. This should be prioritized over investments until fully funded."
          },
          {
            id: 3, title: "Europe Vacation", current: 45000, target: 250000, 
            deadline: "2024-12-15", priority: "medium",
            ai_insight: "Consider placing these funds in a Liquid Mutual Fund or high-yield savings to fight inflation until the trip."
          }
        ]
      });
    }, 300);
  }, []);

  if (!mounted || !data) return <div style={{ padding: '2rem' }}>Loading goals...</div>;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Financial Goals</h1>
          <p className="page-subtitle">Track, simulate, and achieve your financial milestones</p>
        </div>
        <button className="btn btn-primary">
          <Target size={18} /> New Goal
        </button>
      </div>

      <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
        {data.goals.map((g, i) => {
          const progress = Math.min(100, Math.floor((g.current / g.target) * 100));
          const formatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
          
          return (
            <div key={g.id} className={`glass-card animate-fade-in delay-${(i+1)*100}`} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {progress === 100 ? <CheckCircle size={18} color="var(--accent-success)" /> : <Target size={18} color="var(--accent-primary)" />}
                    {g.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)', alignItems: 'center' }}>
                    <span className={`badge badge-${g.priority === 'critical' ? 'danger' : g.priority === 'high' ? 'warning' : 'info'}`}>
                      {g.priority} priority
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Cal size={14} /> By {new Date(g.deadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>{formatter.format(g.current)}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>of {formatter.format(g.target)}</span>
                </div>
                
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    height: '100%', width: `${progress}%`, 
                    background: `linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))`,
                    borderRadius: '4px',
                    transition: 'width 1s ease-out'
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)' }}>{progress}% Complete</span>
                </div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--accent-primary)' }}>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'white' }}>AI Simulator Insight:</strong> {g.ai_insight}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
