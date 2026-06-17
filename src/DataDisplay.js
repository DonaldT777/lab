import React, { useState, useEffect } from 'react';
import { fetchWikiData } from './Api';

const DataDisplay = ({ user }) => {
  const [wikiData, setWikiData] = useState([]);

  useEffect(() => {
    fetchWikiData().then(data => {
      if (data) setWikiData(data);
    });
  }, []);

  return (
    <div className="container" style={{background: 'white', color: 'black', padding: '40px', borderRadius: '10px'}}>
      <h2>Active Session: {user && user.email}</h2>
      <hr />
      <h3>Wikipedia Result:</h3>
      <ul>
        {wikiData.map((item, i) => (
          <li key={i}>{Array.isArray(item) ? item.join(', ') : item}</li>
        ))}
      </ul>
      <button className="red-btn" style={{width: 'auto'}} onClick={() => window.location.href='/'}>Logout</button>
    </div>
  );
};

export default DataDisplay;
