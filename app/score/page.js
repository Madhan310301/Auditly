"use client";
import React, { useState, useEffect } from 'react';
import HealthGauge from '@/components/HealthGauge';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function Score() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setData({
        score: 72,
        grade: "Good",
        factors: [
          { name: "Savings Rate", weight: "30%", score: 95, max: 100, desc: "You save >20% of your income. Excellent.", status: "success" },
          { name: "Debt-to-Income", weight: "25%", score: 50, max: 100, desc: "Your 15.8% DTI is reasonable, but high interest debt hurts your score.", status: "warning" },
          { name: "Budget Adherence", weight: "20%", score: 90, max: 100, desc: "Consistent spending below the 50-30-20 limits.", status: "success" },
          { name: "Investments", weight: "15%", score: 65, max: 100, desc: "Lacking equity exposure for your age and risk profile.", status: "warning" },
          { name: "Emergency Fund", weight: "10%", score: 100, max: 100, desc: "Fully funded for 3 months. Perfect.", status: "success" }
        ],
        improvement_tips: [
          "Pay off the HDFC Credit Card. High-interest debt severely caps your financial score.",
          "Rebalance your portfolio. Move ₹60,000 from Fixed Deposits to Equity Mutual Funds."
        ]
      });
    }, 400);
  }, []);

  if (!data) return <div style={{ padding: '2rem' }}>Loading score data...</div>;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Financial Health Score</h1>
          <p className="page-subtitle">A multi-factor, weighted analysis of your financial strength.</p>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div style={{ gridColumn: 'span 1' }}>
          <HealthGauge score={data.score} />
          
          <div className="glass-card" style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} color="var(--accent-primary)" /> How it is calculated
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Our ML model grades you across 5 dimensions, weighting factors that are most critical to long-term wealth building, such as saving consistency (30%) and toxic debt elimination (25%).
            </p>
          </div>
        </div>

        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: '1.5rem' }}>Score Breakdown</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.factors.map((f, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{f.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginLeft: '0.5rem' }}>{f.weight} weight</span>
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: f.status === 'success' ? 'var(--accent-success)' : 'var(--accent-warning)' }}>
                      {f.score} / {f.max}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '0.5rem' }}>
                    <div style={{ 
                      height: '100%', width: `${(f.score/f.max)*100}%`, borderRadius: '3px',
                      background: f.status === 'success' ? 'var(--accent-success)' : 'var(--accent-warning)'
                    }} />
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ background: 'rgba(99, 102, 241, 0.05)', borderColor: 'rgba(99, 102, 241, 0.2)' }}>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 1rem 0' }}>Steps to reach 85+ (Excellent)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {data.improvement_tips.map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', alignItems: 'flex-start' }}>
                  <ArrowRight size={18} color="var(--accent-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{tip}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
