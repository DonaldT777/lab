// src/reducers/index.js
import { combineReducers } from 'redux';
import authReducer from './authReducer';
import userReducer from './userReducer';

// Combine all reducers into a single root reducer
const rootReducer = combineReducers({
  auth: authReducer,   // Handles authentication state
  users: userReducer   // Handles user list data
});

export default rootReducer;
