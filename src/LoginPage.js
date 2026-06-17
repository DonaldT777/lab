import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Mock database
  const VALID_USER = { email: "admin@test.com", password: "123" };

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === VALID_USER.email && password === VALID_USER.password) {
      setUser({ email }); 
      navigate('/view');  
    } else {
      alert("Access Denied");
    }
  };

  return (
    <div className="login-card">
      <h1>Welcome</h1>
      <p>Login to get started!</p>
      
      <form onSubmit={handleLogin}>
        {/* Key Fix: Controlled inputs with 'value' to allow typing */}
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" className="login-btn">Login</button>
      </form>

      {/* Navigation to RegisterPage */}
      <div style={{ marginTop: '20px' }}>
        <button 
          type="button"
          onClick={() => navigate('/register')} 
          style={{ background: 'none', border: 'none', color: '#8a2be2', cursor: 'pointer', textDecoration: 'underline' }}
        >
          New user? Register here
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
