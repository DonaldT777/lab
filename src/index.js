// src/index.js
import React from 'react';
import ReactDOM from 'react-dom';

// 1. Import Provider from react-redux
import { Provider } from 'react-redux';

// 2. Import your configured Redux store
import store from './store'; 

import App from './App';
import './index.css'; // Keep this if you have an index.css file

// 3. Wrap the App component with Provider and pass the store
ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);
