import React, { useState } from 'react';

const AddCashier = () => {
  const [cashier, setCashier] = useState({
    id: '',
    name: '',
    module: '',
    address: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cashiers = JSON.parse(localStorage.getItem('cashiers')) || [];
    cashiers.push(cashier);
    localStorage.setItem('cashiers', JSON.stringify(cashiers));
    alert('Cashier added successfully!');
    setCashier({ id: '', name: '', module: '', address: '', email: '', password: '' });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add New Cashier</h3>
      <input placeholder="Cashier ID" value={cashier.id} onChange={(e) => setCashier({ ...cashier, id: e.target.value })} required />
      <input placeholder="Cashier Name" value={cashier.name} onChange={(e) => setCashier({ ...cashier, name: e.target.value })} required />
      <input placeholder="Module Number" value={cashier.module} onChange={(e) => setCashier({ ...cashier, module: e.target.value })} required />
      <input placeholder="Address" value={cashier.address} onChange={(e) => setCashier({ ...cashier, address: e.target.value })} required />
      <input type="email" placeholder="Email" value={cashier.email} onChange={(e) => setCashier({ ...cashier, email: e.target.value })} required />
      <input type="password" placeholder="Password" value={cashier.password} onChange={(e) => setCashier({ ...cashier, password: e.target.value })} required />
      <button type="submit">Add Cashier</button>
    </form>
  );
};

export default AddCashier;
