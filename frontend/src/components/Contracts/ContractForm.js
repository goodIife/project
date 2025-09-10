import React, { useState, useEffect } from 'react';

const ContractForm = ({ contract, onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [amount, setAmount] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (contract) {
      setName(contract.name || '');
      setClient(contract.client || '');
      setAmount(contract.amount || '');
      setStartDate(contract.startDate || '');
      setEndDate(contract.endDate || '');
      setDescription(contract.description || '');
    }
  }, [contract]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const contractData = {
      name,
      client,
      amount: Number(amount),
      startDate,
      endDate,
      description,
      id: contract?.id || Date.now()
    };

    // ВРЕМЕННО: просто закрываем форму
    console.log('Данные формы:', contractData);
    if (onCancel) onCancel();
  };

  return (
    <div className="contract-form">
      <h2>{contract ? 'Редактировать' : 'Создать'} контракт</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Название контракта</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Клиент</label>
          <input
            type="text"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Сумма (₽)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Дата начала</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Дата окончания</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Описание</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Отмена
          </button>
          <button type="submit" className="btn-primary">
            {contract ? 'Сохранить' : 'Создать'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContractForm;