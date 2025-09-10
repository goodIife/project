import React, { useState } from 'react';
import ContractsTable from '../components/Contracts/ContractsTable';
import Modal from '../components/common/Modal';

const Contracts = ({ contracts: initialContracts }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreate = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Управление контрактами</h1>
        <button className="btn-primary" onClick={handleCreate}>
          + Новый контракт
        </button>
      </div>

      <ContractsTable contracts={initialContracts || []} />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <div style={{padding: '20px'}}>
          <h2>Создать контракт</h2>
          <p>Модальное окно работает!</p>
          <button className="btn-secondary" onClick={handleCloseModal}>
            Закрыть
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Contracts;