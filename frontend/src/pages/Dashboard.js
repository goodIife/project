import React from 'react';
import StatsCards from '../components/Dashboard/StatsCards';
import ContractsChart from '../components/Dashboard/ContractsChart';
import RecentContracts from '../components/Dashboard/RecentContracts';

const Dashboard = ({ contracts = [] }) => {
  return (
    <div className="page-container">
      <h1>Дашборд</h1>
      
      <StatsCards contracts={contracts} />
      
      <div className="dashboard-grid">
        <div className="dashboard-chart">
          <ContractsChart contracts={contracts} />
        </div>
        
        <div className="dashboard-recent">
          <RecentContracts contracts={contracts} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;