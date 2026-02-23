// src/components/actions/placeAction.js
export const ADD_PLACES = 'ADD_PLACES';
export const CLEAR_PLACES = 'CLEAR_PLACES';

export const addPlacesAction = (places) => ({
  type: ADD_PLACES,
  payload: places,
});

export const clearPlacesAction = () => ({
  type: CLEAR_PLACES,
});
