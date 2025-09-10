import React from 'react';

const StatsCards = ({ contracts = [] }) => {
  // Защита от undefined
  const safeContracts = Array.isArray(contracts) ? contracts : [];
  
  const stats = {
    total: safeContracts.length,
    active: safeContracts.filter(c => {
      if (!c || !c.endDate) return false;
      const endDate = new Date(c.endDate);
      return endDate > new Date();
    }).length,
    expiring: safeContracts.filter(c => {
      if (!c || !c.endDate) return false;
      const endDate = new Date(c.endDate);
      const today = new Date();
      const diffTime = endDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 30 && diffDays > 0;
    }).length,
    expired: safeContracts.filter(c => {
      if (!c || !c.endDate) return false;
      const endDate = new Date(c.endDate);
      return endDate < new Date();
    }).length
  };

  const statCards = [
    { label: 'Всего контрактов', value: stats.total, color: '#2563eb' },
    { label: 'Активные', value: stats.active, color: '#059669' },
    { label: 'Заканчиваются', value: stats.expiring, color: '#d97706' },
    { label: 'Просрочены', value: stats.expired, color: '#dc2626' }
  ];

  return (
    <div className="stats-grid">
      {statCards.map((stat, index) => (
        <div key={index} className="stat-card" style={{ borderLeft: `4px solid ${stat.color}` }}>
          <div className="stat-value" style={{ color: stat.color }}>
            {stat.value}
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;