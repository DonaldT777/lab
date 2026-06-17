import * as types from '../constants/actionTypes';

// FIX: Ensure initialState is an object with an 'accounts' array
const initialState = {
  accounts: [
    { id: 1, firstName: 'admin', lastName: 'admin', email: 'admin@gmail.com', password: 'admin' },
 
  ]
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.ADD_USER:
      return { 
        ...state, 
        accounts: [...state.accounts, action.payload] 
      };
    case types.DELETE_USER:
      return { 
        ...state, 
        accounts: state.accounts.filter(u => u.id !== action.payload) 
      };
    default:
      return state;
  }
};

export default userReducer;
