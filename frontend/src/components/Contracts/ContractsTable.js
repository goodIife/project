import React, { useState, useEffect } from 'react';

const ContractForm = ({ contract, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    amount: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  useEffect(() => {
    if (contract) {
      setFormData({
        name: contract.name || '',
        client: contract.client || '',
        amount: contract.amount || '',
        startDate: contract.startDate || '',
        endDate: contract.endDate || '',
        description: contract.description || ''
      });
    }
  }, [contract]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      amount: Number(formData.amount),
      id: contract?.id || Date.now()
    });
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="contract-form">
      <h2>{contract ? 'Редактировать' : 'Создать'} контракт</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Название контракта</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Клиент</label>
          <input
            type="text"
            name="client"
            value={formData.client}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Сумма (₽)</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Дата начала</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Дата окончания</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Описание</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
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