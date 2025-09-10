import React from 'react';

const RecentContracts = ({ contracts }) => {
  const recentContracts = contracts.slice(0, 5);

  return (
    <div className="content-section">
      <h2>Последние контракты</h2>
      <div className="recent-contracts">
        {recentContracts.map(contract => (
          <div key={contract.id} className="recent-contract-item">
            <div className="contract-info">
              <h4>{contract.name}</h4>
              <p className="client-name">{contract.client}</p>
            </div>
            <div className="contract-amount">
              {contract.amount.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentContracts;