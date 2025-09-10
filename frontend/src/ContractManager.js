import React, { useState, useEffect } from 'react';
import api from './services/api';

const ContractManager = () => {
  const [contracts, setContracts] = useState([]);
  const [newContract, setNewContract] = useState({
    companyname: '',
    contractnumber: '',
    startdate: '',
    enddate: '',
    comments: '',
    manager: ''
  });
  const [loading, setLoading] = useState(false);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/contracts');
      setContracts(response.data);
    } catch (error) {
      console.error('Ошибка при загрузке контрактов:', error);
      alert('Не удалось загрузить контракты');
    } finally {
      setLoading(false);
    }
  };

  const createContract = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/contracts', newContract);
      setContracts([...contracts, response.data]);
      setNewContract({
        companyname: '',
        contractnumber: '',
        startdate: '',
        enddate: '',
        comments: '',
        manager: ''
      });
      alert('Контракт успешно создан!');
    } catch (error) {
      console.error('Ошибка при создании контракта:', error);
      alert('Не удалось создать контракт');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewContract(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  useEffect(() => {
    fetchContracts();
  }, []);

  return (
    <>
      {/* Форма для добавления нового контракта */}
      <section className="contract-form">
        <h2>Добавить новый контракт</h2>
        <form onSubmit={createContract}>
          <div className="form-row">
            <input
              type="text"
              name="companyname"
              placeholder="Название компании *"
              value={newContract.companyname}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="contractnumber"
              placeholder="Номер контракта"
              value={newContract.contractnumber}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="form-row">
            <input
              type="date"
              name="startdate"
              placeholder="Дата начала *"
              value={newContract.startdate}
              onChange={handleInputChange}
              required
            />
            <input
              type="date"
              name="enddate"
              placeholder="Дата окончания *"
              value={newContract.enddate}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-row">
            <input
              type="text"
              name="manager"
              placeholder="Ответственный менеджер"
              value={newContract.manager}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="comments"
              placeholder="Комментарии"
              value={newContract.comments}
              onChange={handleInputChange}
            />
          </div>
          
          <button type="submit">Создать контракт</button>
        </form>
      </section>

      {/* Список контрактов */}
      <section className="contracts-list">
        <h2>Список контрактов</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div className="contracts-table">
            {contracts.length === 0 ? (
              <p>Контрактов пока нет</p>
            ) : (
              contracts.map(contract => (
                <div key={contract.id} className="contract-item">
                  <h3>{contract.companyname}</h3>
                  <p><strong>Номер:</strong> {contract.contractnumber}</p>
                  <p><strong>Окончание:</strong> {new Date(contract.enddate).toLocaleDateString()}</p>
                  <p><strong>Менеджер:</strong> {contract.manager}</p>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </>
  );
};

export default ContractManager;