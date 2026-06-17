import * as types from '../constants/actionTypes';

// FIX: Ensure initialState is an object with an 'accounts' array
const initialState = {
  accounts: [
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@gmail.com', password: '123' },
    { id: 2, firstName: 'Dhiraj', lastName: 'Ray', email: 'only2dhir@gmail.com', password: '123' }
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
