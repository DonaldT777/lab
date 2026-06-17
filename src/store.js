// src/store.js
import { createStore } from 'redux';
import rootReducer from './reducers'; // This looks for src/reducers/index.js

// Create the Redux store using the root reducer
const store = createStore(
  rootReducer,
  // The line below enables the Redux DevTools browser extension if you have it installed
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
