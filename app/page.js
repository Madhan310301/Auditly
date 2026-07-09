"use client";
import React, { useEffect, useState } from 'react';
import StatCard from '@/components/StatCard';
import { ChartCard } from '@/components/ChartCard';
import HealthGauge from '@/components/HealthGauge';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, CreditCard, PiggyBank } from 'lucide-react';
import { Doughnut, Bar, Line } from 'react-chartjs-2';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from the FastAPI backend.
    // For this demo, we use simulated data that matches the seed script.
    setTimeout(() => {
      setData({
        total_income: 85000,
        total_expenses: 39568,
        total_savings: 165000,
        total_investments: 270000,
        total_debt: 190000,
        net_worth: 245000,
        health_score: 72,
        health_grade: "Good",
        monthly_spending: { total_spent: 39568, subscription_total: 768 },
        budget_status: { on_track: true },
        category_breakdown: {
          "Rent": 25000, "Food": 5950, "Transportation": 1350,
          "Utilities": 2099, "Shopping": 3500, "Entertainment": 1100, 
          "Subscriptions": 768, "Healthcare": 450
        },
        recent_transactions: [
          { id: 1, type: "expense", amount: 850, category: "Food", date: "2023-11-20", description: "Zomato Delivery" },
          { id: 2, type: "expense", amount: 119, category: "Subscriptions", date: "2023-11-19", description: "Spotify" },
          { id: 3, type: "expense", amount: 3500, category: "Shopping", date: "2023-11-18", description: "Amazon Clothing" },
          { id: 4, type: "expense", amount: 25000, category: "Rent", date: "2023-11-15", description: "Apartment Rent" },
        ],
        recommendations: [
          "Great job! You are spending within your 50-30-20 budget limits.",
          "Review your ₹768 in monthly subscriptions"
        ]
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Loading your financial data...</p>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}} />
      </div>
    );
  }

  // Chart Data Configurations
  const spendingData = {
    labels: Object.keys(data.category_breakdown).slice(0, 6),
    datasets: [{
      data: Object.values(data.category_breakdown).slice(0, 6),
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',  // Primary
        'rgba(139, 92, 246, 0.8)',  // Secondary
        'rgba(16, 185, 129, 0.8)',  // Success
        'rgba(245, 158, 11, 0.8)',  // Warning
        'rgba(239, 68, 68, 0.8)',   // Danger
        'rgba(59, 130, 246, 0.8)',  // Info
      ],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const trendData = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [
      {
        label: 'Income',
        data: [82000, 82000, 85000, 85000, 85000, 85000],
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Expenses',
        data: [42000, 39000, 48000, 38500, 41000, 39568],
        backgroundColor: 'rgba(239, 68, 68, 0.0)',
        borderColor: 'rgba(239, 68, 68, 0.8)',
        borderWidth: 2,
        tension: 0.4,
      }
    ]
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, Alex! 👋</h1>
          <p className="page-subtitle">Here is your financial overview for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}.</p>
        </div>
        <button className="btn btn-primary animate-fade-in delay-100">
          + Add Transaction
        </button>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard 
          title="Net Worth" value={`₹${data.net_worth.toLocaleString()}`} 
          icon={<Wallet size={24} />} colorClass="accent-primary"
          trend="up" trendValue="2.4%" delay="100"
        />
        <StatCard 
          title="Monthly Income" value={`₹${data.total_income.toLocaleString()}`} 
          icon={<ArrowDownRight size={24} />} colorClass="accent-success"
          delay="200"
        />
        <StatCard 
          title="Monthly Expenses" value={`₹${data.monthly_spending.total_spent.toLocaleString()}`} 
          icon={<ArrowUpRight size={24} />} colorClass="accent-danger"
          trend="down" trendValue="3.1%" delay="300"
        />
        <StatCard 
          title="Total Investments" value={`₹${data.total_investments.toLocaleString()}`} 
          icon={<TrendingUp size={24} />} colorClass="accent-info"
          trend="up" trendValue="1.2%" delay="400"
        />
      </div>

      {/* Middle Dashboard Section */}
      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <ChartCard title="Income vs Expenses Trend" delay="200">
            <Line 
              data={trendData} 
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
        <div>
          <HealthGauge score={data.health_score} />
        </div>
      </div>

      {/* Bottom Dashboard Section */}
      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        <div>
          <ChartCard title="Spending by Category" delay="300">
            <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
              <Doughnut 
                data={spendingData} 
                options={{ 
                  responsive: true, maintainAspectRatio: false,
                  cutout: '75%',
                  plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 15 } } },
                }} 
              />
            </div>
          </ChartCard>
        </div>

        <div className="glass-card animate-fade-in delay-400" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Recent Transactions</h3>
            <button style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 500 }}>View All</button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.recent_transactions.map((tx, idx) => (
              <div key={idx} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)',
                    padding: '0.5rem', borderRadius: '8px' 
                  }}>
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', margin: 0, fontWeight: 500 }}>{tx.description}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', margin: 0 }}>
                      {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • {tx.category}
                    </p>
                  </div>
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  -₹{tx.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>AI Insights</h4>
            {data.recommendations.map((rec, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div style={{ color: 'var(--accent-primary)', marginTop: '2px' }}>✨</div>
                <p style={{ fontSize: '0.85rem', margin: 0 }}>{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
