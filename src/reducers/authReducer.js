// src/reducers/authReducer.js
import * as types from '../constants/actionTypes';

// Initial state for authentication
const initialState = {
  authorizedUser: null
};

// The reducer listens for dispatched actions and updates the state
const authReducer = (state = initialState, action) => {
  // Debugging log to see every action that reaches this reducer
  console.log("AuthReducer seen action:", action.type); 

  switch (action.type) {
    case types.LOGIN_USER:
      // When LOGIN_USER is intercepted, save the user data
      console.log("AuthReducer SUCCESS: Saving user data to Redux Store:", action.payload);
      return { 
        ...state, 
        authorizedUser: action.payload 
      };
      
    case types.LOGOUT_USER:
      // Clear user data upon logout
      return { 
        ...state, 
        authorizedUser: null 
      };
      
    default:
      return state;
  }
};

export default authReducer;
