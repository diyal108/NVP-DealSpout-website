import React, { useState } from 'react';
import './Sidebar.css';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  showCoupons: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, showCoupons }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'groceries', label: 'Groceries', icon: '🍎' },
    { id: 'restaurants', label: 'Restaurants', icon: '🍴' },
    { id: 'electronics', label: 'Electronics', icon: '💻' },
    { id: 'clothing', label: 'Clothing', icon: '👕' },
    { id: 'books', label: 'Books/Stationary', icon: '📚' },
    { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
    { id: 'wellness', label: 'Wellness', icon: '💆' },
    { id: 'coupons', label: 'Coupons', icon: '🎟️' },
  ].filter(item => item.id !== 'coupons' || showCoupons);

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!isCollapsed && <span className="sidebar-logo">DealSprout</span>}
        <button 
          className="toggle-btn" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label="Toggle Sidebar"
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        {!isCollapsed && <p className="version">v1.0.0-proto</p>}
      </div>
    </div>
  );
};

export default Sidebar;
