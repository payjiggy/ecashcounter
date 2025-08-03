import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import AddCashier from './AddCashier';
import CashierPrompt from './CashierPrompt';
import Transactions from './Transactions';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="content">
        <Routes>
          <Route path="/" element={<h2>Welcome to the Admin Dashboard</h2>} />
          <Route path="add-cashier" element={<AddCashier />} />
          <Route path="cashier-login" element={<CashierPrompt />} />
          <Route path="transactions" element={<Transactions />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
