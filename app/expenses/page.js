"use client";
import React, { useState, useEffect } from 'react';
import { ChartCard } from '@/components/ChartCard';
import { Bar } from 'react-chartjs-2';
import { AlertTriangle, Filter, Plus, Search } from 'lucide-react';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  
  useEffect(() => {
    // Simulated data
    setTimeout(() => {
      setExpenses([
        { id: 101, amount: 85000, category: "Shopping", desc: "Apple Store iPhone", date: "2023-11-28", isAnomaly: true },
        { id: 102, amount: 850, category: "Food", desc: "Zomato Delivery", date: "2023-11-20", isAnomaly: false },
        { id: 103, amount: 119, category: "Subscriptions", desc: "Spotify", date: "2023-11-19", isAnomaly: false },
        { id: 104, amount: 3500, category: "Shopping", desc: "Amazon Clothing", date: "2023-11-18", isAnomaly: false },
        { id: 105, amount: 25000, category: "Rent", desc: "Apartment Rent", date: "2023-11-15", isAnomaly: false },
        { id: 106, amount: 4500, category: "Food", desc: "Supermarket Groceries", date: "2023-11-12", isAnomaly: false },
        { id: 107, amount: 649, category: "Subscriptions", desc: "Netflix", date: "2023-11-10", isAnomaly: false },
        { id: 108, amount: 899, category: "Utilities", desc: "Jio Broadband", date: "2023-11-05", isAnomaly: false },
      ]);
    }, 400);
  }, []);

  const barData = {
    labels: ['Nov 1-5', 'Nov 6-10', 'Nov 11-15', 'Nov 16-20', 'Nov 21-25', 'Nov 26-30'],
    datasets: [{
      label: 'Spending',
      data: [899, 649, 29500, 3619, 0, 85000],
      backgroundColor: 'rgba(99, 102, 241, 0.6)',
      borderColor: 'rgba(99, 102, 241, 1)',
      borderWidth: 1,
      borderRadius: 4,
    }]
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Expense Tracker</h1>
          <p className="page-subtitle">AI analysis has detected 1 spending anomaly this month.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Add Expense
        </button>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <ChartCard title="Daily Spending Trend">
            <Bar 
              data={barData} 
              options={{ 
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </ChartCard>
        </div>
        
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-warning)' }}>
            <AlertTriangle size={18} /> AI Anomaly Detection
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Our Isolation Forest model flagged the following transaction as highly unusual compared to your historical spending patterns.
          </p>
          
          {expenses.filter(e => e.isAnomaly).map(e => (
            <div key={e.id} style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '1rem', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 600 }}>{e.desc}</span>
                <span style={{ color: 'var(--accent-danger)', fontWeight: 600 }}>₹{e.amount.toLocaleString()}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                {e.date} • Categorized as {e.category}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button style={{ flex: 1, background: 'var(--bg-hover)', border: 'none', color: 'white', padding: '0.4rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>Verify</button>
                <button style={{ flex: 1, background: 'rgba(239, 68, 68, 0.2)', border: 'none', color: 'var(--accent-danger)', padding: '0.4rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>Flag as Fraud</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', margin: 0 }}>All Transactions</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} color="var(--text-tertiary)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" placeholder="Search..." style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 0.5rem 0.5rem 2rem', borderRadius: '6px', fontSize: '0.85rem', outline: 'none' }} />
            </div>
            <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><Filter size={16} /></button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ color: 'var(--text-tertiary)', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
              <th style={{ padding: '0.75rem', fontWeight: 500 }}>Date</th>
              <th style={{ padding: '0.75rem', fontWeight: 500 }}>Description</th>
              <th style={{ padding: '0.75rem', fontWeight: 500 }}>Category</th>
              <th style={{ padding: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                <td style={{ padding: '1rem 0.75rem', color: 'var(--text-secondary)' }}>{e.date}</td>
                <td style={{ padding: '1rem 0.75rem', fontWeight: 500 }}>
                  {e.isAnomaly && <AlertTriangle size={14} color="var(--accent-warning)" style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />}
                  {e.desc}
                </td>
                <td style={{ padding: '1rem 0.75rem' }}>
                  <span className={`badge badge-${e.category === 'Food' ? 'warning' : e.category === 'Rent' ? 'info' : 'neutral'}`}>
                    {e.category}
                  </span>
                </td>
                <td style={{ padding: '1rem 0.75rem', textAlign: 'right', fontWeight: 600 }}>
                  ₹{e.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
