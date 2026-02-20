import { combineReducers } from 'redux';
import Login from '../Container/Login/Login-slice';
import Register from '../Container/Register/Register-slice';
// import Post from '../Container/Post-builder-Property/Post-slice';
import PropertyDetail from '../Container/PropertyDetail/PropertyDetail-slice';


import Home from '../Container/Home/Home-slice'; 
const rootReducer = combineReducers({
  Login,
  Register,
  // Post,
  PropertyDetail,
  Home
});

export default rootReducer;
