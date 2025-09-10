import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: '📊', label: 'Дашборд' },
    { path: '/contracts', icon: '📋', label: 'Контракты' },
    { path: '/analytics', icon: '📈', label: 'Аналитика' },
    { path: '/settings', icon: '⚙️', label: 'Настройки' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>NORSEC</h3>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <span>👤 Аккаунт</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;