import React, { useState } from 'react';

const CashierPrompt = () => {
  const [id, setId] = useState('');
  const [cashier, setCashier] = useState(null);

  const handleLogin = () => {
    const cashiers = JSON.parse(localStorage.getItem('cashiers')) || [];
    const found = cashiers.find(c => c.id === id);
    if (found) {
      setCashier(found);
    } else {
      alert('Cashier ID not found.');
    }
  };

  return (
    <div>
      <h3>Cashier Login</h3>
      <input placeholder="Enter Cashier ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      {cashier && (
        <div className="cashier-info">
          <p><b>ID:</b> {cashier.id}</p>
          <p><b>Name:</b> {cashier.name}</p>
          <p><b>Module:</b> {cashier.module}</p>
          <p><b>Email:</b> {cashier.email}</p>
        </div>
      )}
    </div>
  );
};

export default CashierPrompt;
