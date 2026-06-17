import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import DataDisplay from './DataDisplay';
import './App.css';

function App() {
  const [authorizedUser, setAuthorizedUser] = useState(null);
  
  // Initial accounts data
  const [accounts, setAccounts] = useState([
    { firstName: "Admin", email: "admin@test.com", password: "123" }
  ]);

  return (
    <Router>
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<LoginPage setUser={setAuthorizedUser} accounts={accounts} />} />
          <Route path="/register" element={<RegisterPage setAccounts={setAccounts} accounts={accounts} />} />
          <Route 
            path="/view" 
            element={authorizedUser ? <DataDisplay user={authorizedUser} /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;