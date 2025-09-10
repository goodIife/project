import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AnalyticsChart = ({ contracts }) => {
  // Статистика по месяцам
  const monthlyData = contracts.reduce((acc, contract) => {
    const month = new Date(contract.enddate).toLocaleDateString('ru-RU', { month: 'long' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(monthlyData).map(([month, count]) => ({
    month,
    count
  }));

  // Статистика по статусам
  const statusData = [
    { name: 'Активные', value: contracts.filter(c => new Date(c.enddate) > new Date()).length },
    { name: 'Заканчиваются', value: contracts.filter(c => {
      const diff = new Date(c.enddate) - new Date();
      return diff > 0 && diff <= 30 * 24 * 60 * 60 * 1000;
    }).length },
    { name: 'Просрочены', value: contracts.filter(c => new Date(c.enddate) < new Date()).length }
  ];

  const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="analytics-charts">
      <div className="chart-container">
        <h3>Контракты по месяцам окончания</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#64ffda" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3>Статус контрактов</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;