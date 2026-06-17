import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ accounts, setAccounts }) => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = { ...formData, id: accounts.length + 1 };
    setAccounts([...accounts, newUser]); // Add to root state
    alert("Registration Successful!");
    navigate('/'); 
  };

  return (
    <div className="login-card">
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <input placeholder="First Name" onChange={e => setFormData({...formData, firstName: e.target.value})} required />
        <input placeholder="Last Name" onChange={e => setFormData({...formData, lastName: e.target.value})} required />
        <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} required />
        <button type="submit" className="red-btn">Create Account</button>
      </form>
    </div>
  );
};

export default RegisterPage;
