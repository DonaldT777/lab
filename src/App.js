// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import DataDisplay from './DataDisplay';
import './App.css';

function App() {
  // Safely read the login status from Redux store
  const authorizedUser = useSelector(state => {
    return state.auth ? state.auth.authorizedUser : null;
  });

  // DEBUG LOG: Check who is currently logged in according to App.js
  console.log("App.js Security Guard - Current User:", authorizedUser);

  return (
    <Router>
      <div className="app-wrapper">
        <Routes>
          {/* Default Route: Login */}
          <Route path="/" element={<LoginPage />} />
          
          {/* Register Route */}
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Protected Route: Only allows access if authorizedUser exists */}
          <Route 
            path="/view" 
            element={authorizedUser ? <DataDisplay /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
