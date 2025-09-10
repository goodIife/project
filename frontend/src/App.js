import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Contracts from './pages/Contracts';
import Analytics from './pages/Analytics';
import { mockContracts } from './data/mockData';
import './App.css';

function App() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setContracts(mockContracts);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard contracts={contracts} />} />
          <Route 
            path="/contracts" 
            element={<Contracts contracts={contracts} />} 
          />
          <Route path="/analytics" element={<Analytics contracts={contracts} />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;