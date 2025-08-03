import React, { useState } from 'react';

const Transactions = () => {
  const [transactions, setTransactions] = useState(JSON.parse(localStorage.getItem('transactions')) || []);
  const [newTransaction, setNewTransaction] = useState({ user: '', amount: '', time: '' });

  const addTransaction = () => {
    const updated = [...transactions, newTransaction];
    localStorage.setItem('transactions', JSON.stringify(updated));
    setTransactions(updated);
    setNewTransaction({ user: '', amount: '', time: '' });
  };

  return (
    <div>
      <h3>Transactions</h3>
      <input placeholder="User" value={newTransaction.user} onChange={(e) => setNewTransaction({ ...newTransaction, user: e.target.value })} />
      <input placeholder="Amount" value={newTransaction.amount} onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })} />
      <input placeholder="Time" value={newTransaction.time} onChange={(e) => setNewTransaction({ ...newTransaction, time: e.target.value })} />
      <button onClick={addTransaction}>Add Transaction</button>

      <table>
        <thead>
          <tr><th>User</th><th>Amount</th><th>Time</th></tr>
        </thead>
        <tbody>
          {transactions.map((t, i) => (
            <tr key={i}><td>{t.user}</td><td>{t.amount}</td><td>{t.time}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;
