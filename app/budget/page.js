"use client";
import React, { useState, useEffect } from 'react';
import { ChartCard } from '@/components/ChartCard';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';

export default function BudgetPlanner() {
  const [data, setData] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Simulated backend data
    setTimeout(() => {
      setData({
        income: 85000,
        rule: "50-30-20 Rule",
        target: {
          needs: { amount: 42500, pct: 50 },
          wants: { amount: 25500, pct: 30 },
          savings: { amount: 17000, pct: 20 }
        },
        actual: {
          needs: { amount: 35049, pct: 41.2 },
          wants: { amount: 4519, pct: 5.3 },
          savings: { amount: 45432, pct: 53.5 }
        },
        categories: {
          "Rent": { budget: 25000, spent: 25000 },
          "Food": { budget: 12000, spent: 5950 },
          "Transportation": { budget: 5000, spent: 1350 },
          "Shopping": { budget: 8000, spent: 3500 },
          "Utilities": { budget: 4000, spent: 2099 }
        },
        advice: [
          "Great job! You are spending well within your fixed needs budget.",
          "Your savings rate this month is exceptional (53%), exceeding the 20% target."
        ]
      });
    }, 500);
  }, []);

  if (!mounted || !data) return <div style={{ padding: '2rem' }}>Loading budget data...</div>;

  const barData = {
    labels: ['Needs (50%)', 'Wants (30%)', 'Savings (20%)'],
    datasets: [
      {
        label: 'Budget Target',
        data: [data.target.needs.amount, data.target.wants.amount, data.target.savings.amount],
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 1,
      },
      {
        label: 'Actual Spent',
        data: [data.actual.needs.amount, data.actual.wants.amount, data.actual.savings.amount],
        backgroundColor: [
          data.actual.needs.amount > data.target.needs.amount ? 'rgba(239, 68, 68, 0.8)' : 'rgba(16, 185, 129, 0.8)',
          data.actual.wants.amount > data.target.wants.amount ? 'rgba(239, 68, 68, 0.8)' : 'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)'
        ],
        borderWidth: 0,
      }
    ]
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Budget Planner</h1>
          <p className="page-subtitle">AI-optimized budget based on the {data.rule}</p>
        </div>
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={18} /> On Track
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card animate-fade-in delay-100" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target size={18} color="var(--accent-primary)" /> 
            Target vs Actual Allocation
          </h3>
          <div style={{ height: '300px' }}>
            <Bar 
              data={barData} 
              options={{ 
                responsive: true, maintainAspectRatio: false,
                scales: {
                  y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>

        <div className="glass-card animate-fade-in delay-200" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>AI Budget Insights</h3>
          
          <div style={{ background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Monthly Income</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>₹{data.income.toLocaleString()}</p>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.advice.map((adv, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px' }}>
                <div style={{ color: 'var(--accent-primary)', marginTop: '2px' }}>✨</div>
                <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.4 }}>{adv}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card animate-fade-in delay-300">
        <h3 style={{ fontSize: '1.05rem', marginBottom: '1.5rem' }}>Category Breakdowns</h3>
        <div className="grid grid-cols-2">
          {Object.entries(data.categories).map(([cat, info], idx) => {
            const pct = Math.min(100, (info.spent / info.budget) * 100);
            const isOver = info.spent > info.budget;
            return (
              <div key={idx} style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: 500 }}>{cat}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: isOver ? 'var(--accent-danger)' : 'white' }}>₹{info.spent.toLocaleString()}</span> / ₹{info.budget.toLocaleString()}
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    height: '100%', 
                    width: `${pct}%`, 
                    background: isOver ? 'var(--accent-danger)' : 'var(--accent-primary)',
                    borderRadius: '4px'
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
