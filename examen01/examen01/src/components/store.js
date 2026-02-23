// src/components/store.js
import { createStore, combineReducers } from 'redux';
import placeReducer from './reducers/placeReducer';

const rootReducer = combineReducers({
  placeReducer: placeReducer,
});

const configureStore = () => {
  return createStore(rootReducer);
};

export default configureStore;
