import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addUser, deleteUser } from './actions/userActions';

const DataDisplay = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' });
  
  // CRITICAL: Read users array from Redux store safely
  const accounts = useSelector(state => (state.users && state.users.accounts) ? state.users.accounts : []);
  const dispatch = useDispatch();

  // CRITICAL: Dispatch ADD_USER action
  const handleAddUser = () => {
    if (formData.firstName && formData.email) {
      dispatch(addUser({ ...formData, id: Date.now() }));
      setFormData({ firstName: '', lastName: '', email: '' }); 
    }
  };

  return (
    <div style={{ background: '#e6e6fa', padding: '40px', color: '#000', minHeight: '100vh', width: '100vw' }}>
      
      {/* --- FORM SECTION --- */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', marginBottom: '40px' }}>
        <button onClick={handleAddUser} className="red-btn" style={{ width: '120px' }}>
          Add User
        </button>
        
        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>FirstName</label>
          <input 
            style={{ padding: '8px', border: '1px solid #888', background: '#fff', color: '#000' }}
            value={formData.firstName} 
            onChange={e => setFormData({...formData, firstName: e.target.value})} 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>LastName</label>
          <input 
            style={{ padding: '8px', border: '1px solid #888', background: '#fff', color: '#000' }}
            value={formData.lastName} 
            onChange={e => setFormData({...formData, lastName: e.target.value})} 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Email</label>
          <input 
            style={{ padding: '8px', border: '1px solid #888', background: '#fff', color: '#000' }}
            value={formData.email} 
            onChange={e => setFormData({...formData, email: e.target.value})} 
          />
        </div>
      </div>

      {/* --- TABLE SECTION --- */}
      <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>Users</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th style={{ padding: '10px' }}>Id</th>
            <th style={{ padding: '10px' }}>FirstName</th>
            <th style={{ padding: '10px' }}>LastName</th>
            <th style={{ padding: '10px' }}>Email</th>
            <th style={{ padding: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((user, index) => (
            <tr key={user.id || index} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{index + 1}</td>
              <td style={{ padding: '10px' }}>{user.firstName}</td>
              <td style={{ padding: '10px' }}>{user.lastName}</td>
              <td style={{ padding: '10px' }}>{user.email}</td>
              <td style={{ padding: '10px' }}>
                {/* CRITICAL: Dispatch DELETE_USER action */}
                <button 
                  onClick={() => dispatch(deleteUser(user.id))} 
                  className="red-btn" 
                  style={{ width: '80px', padding: '6px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataDisplay;
