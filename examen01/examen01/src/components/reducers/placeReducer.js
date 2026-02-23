// src/components/reducers/placeReducer.js
import { ADD_PLACES, CLEAR_PLACES } from '../actions/placeAction';

const initialState = {
  placesList: [],
};

export default function placeReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PLACES:
      return {
        ...state,
        placesList: action.payload,  // payload = array de lugares
      };
    case CLEAR_PLACES:
      return {
        ...state,
        placesList: [],
      };
    default:
      return state;
  }
}
