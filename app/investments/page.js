"use client";
import React, { useState, useEffect } from 'react';
import { ChartCard } from '@/components/ChartCard';
import { Doughnut } from 'react-chartjs-2';
import { ShieldCheck, TrendingUp, AlertCircle, Briefcase } from 'lucide-react';

export default function Investments() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setData({
        total: 270000,
        risk_profile: "Aggressive",
        assets: [
          { name: "Reliance Ind", type: "Stocks", amount: 25000, returns: 12.5 },
          { name: "SBI Bluechip", type: "Mutual Funds", amount: 65000, returns: 14.2 },
          { name: "HDFC FD", type: "Fixed Deposits", amount: 150000, returns: 7.1 },
          { name: "SGB", type: "Gold", amount: 30000, returns: 11.0 }
        ],
        allocation: {
          "Stocks & Equity MFs": 90000,
          "Fixed Income": 150000,
          "Commodities": 30000
        },
        ai_advice: [
          "Your current portfolio is 55% Fixed Income, which is too conservative for your 'Aggressive' risk profile.",
          "Consider reallocating ₹60,000 from Fixed Deposits into Index Funds to match your target equity allocation."
        ]
      });
    }, 400);
  }, []);

  if (!data) return <div style={{ padding: '2rem' }}>Loading investment data...</div>;

  const doughnutData = {
    labels: Object.keys(data.allocation),
    datasets: [{
      data: Object.values(data.allocation),
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)'
      ],
      borderWidth: 0
    }]
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Investment Guidance</h1>
          <p className="page-subtitle">AI-driven portfolio analysis & risk management</p>
        </div>
      </div>

      {/* Disclaimers are crucial for Fintech */}
      <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
        <ShieldCheck size={20} color="var(--accent-info)" />
        <span style={{ fontSize: '0.85rem' }}><strong>Disclaimer:</strong> This application provides educational financial insights only and does not constitute professional financial advice.</span>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card animate-fade-in delay-100">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Total Portfolio Value</h3>
          <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'white' }}>₹{data.total.toLocaleString()}</p>
        </div>
        <div className="glass-card animate-fade-in delay-200">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Risk Profile</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <span className="badge badge-danger">{data.risk_profile}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', cursor: 'pointer', textDecoration: 'underline' }}>Retake Quiz</span>
          </div>
        </div>
        <div className="glass-card animate-fade-in delay-300">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Avg. Annual Return</h3>
          <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'var(--accent-success)' }}>+9.8%</p>
        </div>
        <div className="glass-card animate-fade-in delay-400">
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Market Status</h3>
          <p style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0.5rem 0 0 0', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingUp size={18} color="var(--accent-success)"/> Bullish</p>
        </div>
      </div>

      <div className="grid grid-cols-3">
        <div style={{ gridColumn: 'span 1' }}>
          <ChartCard title="Asset Allocation">
             <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
              <Doughnut 
                data={doughnutData} 
                options={{ 
                  responsive: true, maintainAspectRatio: false,
                  cutout: '70%',
                  plugins: { legend: { position: 'bottom' } },
                }} 
              />
            </div>
          </ChartCard>
        </div>

        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Portfolio Holdings</h3>
            <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>+ Add Asset</button>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ color: 'var(--text-tertiary)', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem', fontWeight: 500 }}>Asset Name</th>
                <th style={{ padding: '0.75rem', fontWeight: 500 }}>Asset Class</th>
                <th style={{ padding: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Value</th>
                <th style={{ padding: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Returns (YoY)</th>
              </tr>
            </thead>
            <tbody>
              {data.assets.map((a, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '1rem 0.75rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Briefcase size={16} color="var(--accent-primary)" /> {a.name}
                  </td>
                  <td style={{ padding: '1rem 0.75rem' }}>{a.type}</td>
                  <td style={{ padding: '1rem 0.75rem', textAlign: 'right', fontWeight: 600 }}>₹{a.amount.toLocaleString()}</td>
                  <td style={{ padding: '1rem 0.75rem', textAlign: 'right', color: 'var(--accent-success)' }}>+{a.returns}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: '2rem', background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '8px' }}>
             <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <AlertCircle size={16} /> AI Rebalancing Advice
             </h4>
             <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.ai_advice.map((adv, i) => <li key={i}>{adv}</li>)}
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
