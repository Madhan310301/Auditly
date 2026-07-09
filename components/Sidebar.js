"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Receipt, PiggyBank, Briefcase, CreditCard, MessageSquare, Target, Activity, Menu, X, LogOut } from 'lucide-react';

const Sidebar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
      if (window.innerWidth > 900) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar on mobile when navigating
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false);
    }
  }, [pathname, isMobile]);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Expenses', path: '/expenses', icon: <Receipt size={20} /> },
    { name: 'Budget Planner', path: '/budget', icon: <PiggyBank size={20} /> },
    { name: 'Investments', path: '/investments', icon: <Briefcase size={20} /> },
    { name: 'Debts', path: '/debts', icon: <CreditCard size={20} /> },
    { name: 'Goals', path: '/goals', icon: <Target size={20} /> },
    { name: 'AI Coach', path: '/coach', icon: <MessageSquare size={20} /> },
    { name: 'Health Score', path: '/score', icon: <Activity size={20} /> }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button 
          onClick={toggleSidebar} 
          className="mobile-menu-btn"
          style={{
            position: 'fixed',
            top: '1rem',
            left: '1rem',
            zIndex: 100,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            padding: '0.5rem',
            color: 'var(--text-primary)',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div 
          onClick={toggleSidebar}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 40
          }}
        />
      )}

      {/* Sidebar */}
      <aside 
        className="sidebar-container"
        style={{
          width: 'var(--sidebar-width)',
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-light)',
          position: 'fixed',
          top: 0,
          left: isOpen ? 0 : 'calc(-1 * var(--sidebar-width))',
          bottom: 0,
          zIndex: 50,
          transition: 'left 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: isMobile ? 'var(--shadow-lg)' : 'none'
        }}
      >
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              width: '36px', height: '36px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 'bold', fontSize: '1.2rem',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
            }}>A</div>
            <div>
              <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Auditly</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', margin: 0 }}>Financial Coach</p>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', overflowY: 'auto' }}>
          <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-tertiary)', margin: '0 0 0.5rem 0.5rem', fontWeight: 600 }}>Main Menu</p>
          
          {navItems.map((item) => {
            const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== '/');
            return (
              <Link 
                href={item.path} 
                key={item.name}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem', borderRadius: '8px',
                  color: isActive ? 'white' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                  transition: 'all 0.2s',
                  fontSize: '0.95rem', fontWeight: isActive ? 500 : 400
                }}
              >
                <div style={{ 
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-tertiary)',
                  transition: 'color 0.2s'
                }}>
                  {item.icon}
                </div>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: '1.5rem 1rem', borderTop: '1px solid var(--border-light)' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%',
            padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-secondary)',
            transition: 'background 0.2s', textAlign: 'left'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={20} color="var(--text-tertiary)" />
            Logout (Demo)
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
