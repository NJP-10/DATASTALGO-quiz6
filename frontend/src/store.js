import {configureStore} from '@reduxjs/toolkit';
import {thunk} from 'redux-thunk';
import { serviceListReducer } from './Redux/Reducers/serviceReducers';
import { combineReducers} from 'redux';

const reducer = combineReducers({
    serviceList: serviceListReducer
});
const initialState = {

}

const middleware = [thunk];

const store = configureStore({
    reducer,
    initialState,
    myMiddleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
});

export default store;