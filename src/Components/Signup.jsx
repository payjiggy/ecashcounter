import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ adminId: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('admin', JSON.stringify(form));
    alert('Signup successful! Proceed to login.');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <h2>Admin Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Admin ID"
          onChange={(e) => setForm({ ...form, adminId: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
