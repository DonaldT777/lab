import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from './actions/userActions';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = (e) => {
    e.preventDefault();
    // Dispatch new user to Redux store
    dispatch(addUser({ ...formData, id: Date.now() }));
    alert("Registration Complete");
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
        <button type="submit" className="red-btn">Sign Up</button>
      </form>
      <button className="nav-btn" onClick={() => navigate('/')}>Back to Login</button>
    </div>
  );
};

export default RegisterPage;
