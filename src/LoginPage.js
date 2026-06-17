import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login } from './actions/userActions';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const accounts = useSelector(state => {
    return (state.users && state.users.accounts) ? state.users.accounts : [];
  });

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page reload
    
    // --- DEBUG LOGS (监控探头) ---
    console.log("1. Login button clicked!");
    console.log("2. Input - Email:", email, "Password:", password);
    console.log("3. Data from Redux:", accounts);
    
    const userFound = accounts.find(a => a.email === email && a.password === password);
    
    console.log("4. Match result:", userFound);
    // ----------------------------

    if (userFound) {
      try {
        console.log("5. Success! Dispatching to Redux...");
        dispatch(login(userFound));
        console.log("6. Jumping to /view...");
        navigate('/view');
      } catch (error) {
        console.error("ERROR during dispatch or navigate:", error);
      }
    } else {
      console.log("5. Failed! Showing alert...");
      alert("Error: Incorrect Email or Password");
    }
  };

  return (
    <div className="login-card">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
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
        <button type="submit" className="red-btn">Login</button>
      </form>
      <button type="button" className="nav-btn" onClick={() => navigate('/register')}>
        Create Account
      </button>
    </div>
  );
};

export default LoginPage;
