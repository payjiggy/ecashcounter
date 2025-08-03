import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <div className="sidebar">
    <h3>Admin Menu</h3>
    <ul>
      <li><NavLink to="/dashboard">Home</NavLink></li>
      <li><NavLink to="add-cashier">Add Cashier</NavLink></li>
      <li><NavLink to="cashier-login">Cashier Login</NavLink></li>
      <li><NavLink to="transactions">Transactions</NavLink></li>
    </ul>
  </div>
);

export default Sidebar;
