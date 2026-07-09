"use client";
import React, { useState, useEffect } from 'react';
import { ChartCard } from '@/components/ChartCard';
import { Line } from 'react-chartjs-2';
import { Scale, TrendingDown, Info, Zap } from 'lucide-react';

export default function Debts() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setData({
        total_debt: 190000,
        monthly_payment: 13500,
        debts: [
          { name: "HDFC Regalia", type: "Credit Card", remaining: 45000, rate: 42.0, min_payment: 5000 },
          { name: "ICICI Loan", type: "Personal Loan", remaining: 145000, rate: 14.5, min_payment: 8500 }
        ],
        strategies: {
          avalanche: { name: "Avalanche Method", months: 16, total_interest: 24500, description: "Pays highest interest debt first. mathematically optimal." },
          snowball: { name: "Snowball Method", months: 18, total_interest: 28900, description: "Pays smallest balance first. Good for motivation." }
        },
        recommendation: "Avalanche Method",
        ai_advice: "Because your Credit Card interest rate is exceptionally high (42%), I strongly recommend the Avalanche method. Paying the credit card off first will save you ₹4,400 in interest and clear you from debt 2 months sooner."
      });
    }, 450);
  }, []);

  if (!data) return <div style={{ padding: '2rem' }}>Loading debt data...</div>;

  const payoffData = {
    labels: Array.from({length: 18}, (_, i) => `Month ${i+1}`),
    datasets: [
      {
        label: 'Avalanche Balance',
        data: [190000, 178000, 165000, 151000, 136000, 120000, 105000, 90000, 75000, 60000, 45000, 30000, 15000, 0, 0, 0, 0, 0],
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.3
      },
      {
        label: 'Snowball Balance',
        data: [190000, 179000, 168000, 156000, 143000, 130000, 117000, 103000, 89000, 75000, 60000, 45000, 30000, 15000, 5000, 0, 0, 0],
        borderColor: 'rgba(245, 158, 11, 1)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 5],
        tension: 0.3
      }
    ]
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Debt Management</h1>
          <p className="page-subtitle">AI optimization for fastest debt freedom</p>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <TrendingDown size={18} /> Add Debt
        </button>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card animate-fade-in delay-100">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Total Outstanding Debt</h3>
          <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'white' }}>₹{data.total_debt.toLocaleString()}</p>
        </div>
        <div className="glass-card animate-fade-in delay-200">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Monthly Payments</h3>
          <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'var(--text-primary)' }}>₹{data.monthly_payment.toLocaleString()}</p>
        </div>
        <div className="glass-card animate-fade-in delay-300" style={{ background: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.3)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <Zap size={16} /> AI Recommended Strategy
          </h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'white' }}>{data.recommendation}</p>
        </div>
      </div>

      <div className="grid grid-cols-3">
        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
           <ChartCard title="Payoff Timeline Simulation">
             <Line 
              data={payoffData} 
              options={{ 
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: {
                  y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </ChartCard>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card">
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Scale size={18} /> Strategy Comparison
            </h3>
            
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', marginBottom: '1rem' }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-success)', fontSize: '0.95rem' }}>{data.strategies.avalanche.name} (Recommended)</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Payoff Time: <strong style={{color:'white'}}>{data.strategies.avalanche.months} mos</strong></span>
                <span>Interest: <strong style={{color:'white'}}>₹{data.strategies.avalanche.total_interest.toLocaleString()}</strong></span>
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '8px' }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-warning)', fontSize: '0.95rem' }}>{data.strategies.snowball.name}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Payoff Time: <strong style={{color:'white'}}>{data.strategies.snowball.months} mos</strong></span>
                <span>Interest: <strong style={{color:'white'}}>₹{data.strategies.snowball.total_interest.toLocaleString()}</strong></span>
              </div>
            </div>
            
            <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', lineHeight: 1.5, color: 'var(--text-tertiary)', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <Info size={16} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ margin: 0 }}>{data.ai_advice}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="glass-card" style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', margin: '0 0 1.5rem 0' }}>Your Debts</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ color: 'var(--text-tertiary)', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem', fontWeight: 500 }}>Debt Name</th>
                <th style={{ padding: '0.75rem', fontWeight: 500 }}>Type</th>
                <th style={{ padding: '0.75rem', fontWeight: 500 }}>Interest Rate</th>
                <th style={{ padding: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Min Payment</th>
                <th style={{ padding: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Remaining Balance</th>
              </tr>
            </thead>
            <tbody>
              {data.debts.map((d, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '1rem 0.75rem', fontWeight: 500 }}>{d.name}</td>
                  <td style={{ padding: '1rem 0.75rem' }}><span className="badge badge-neutral">{d.type}</span></td>
                  <td style={{ padding: '1rem 0.75rem', color: d.rate > 20 ? 'var(--accent-danger)' : 'var(--text-secondary)' }}>{d.rate}%</td>
                  <td style={{ padding: '1rem 0.75rem', textAlign: 'right' }}>₹{d.min_payment.toLocaleString()}</td>
                  <td style={{ padding: '1rem 0.75rem', textAlign: 'right', fontWeight: 600 }}>₹{d.remaining.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
        </table>
      </div>
    </div>
  );
}
