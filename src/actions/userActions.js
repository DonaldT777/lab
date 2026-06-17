// src/actions/userActions.js
import * as types from '../constants/actionTypes';

// Action Creator for logging in
export const login = (user) => {
  return {
    type: types.LOGIN_USER, // Must perfectly match the constant
    payload: user
  };
};

// Action Creator for logging out
export const logout = () => {
  return {
    type: types.LOGOUT_USER
  };
};

// Action Creator for registering a new user
export const addUser = (user) => {
  return {
    type: types.ADD_USER,
    payload: user
  };
};

// Action Creator for deleting a user
export const deleteUser = (userId) => {
  return {
    type: types.DELETE_USER,
    payload: userId
  };
};
