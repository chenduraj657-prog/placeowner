import { all, fork } from 'redux-saga/effects';
import * as Loginsaga from '../Container/Login/Login-saga';
import * as Registersaga from '../Container/Register/Register-saga';
// import * as postsaga from '../Container/Post-builder-Property/Post-saga';
import * as HomeSaga from '../Container/Home/Home-saga'; 
import * as PropertyDetailSaga from '../Container/PropertyDetail/PropertyDetail-saga';


export default function* rootSaga() {
  const login = Object.values(Loginsaga).map(saga => {
    return fork(saga);
  });
  const Register = Object.values(Registersaga).map(saga => {
    return fork(saga);
  });
   const Home = Object.values(HomeSaga).map(saga => { // Add home sagas
    return fork(saga);
  });
  // const Post = Object.values(postsaga).map(saga => {
  //   return fork(saga);
  // });
  const PropertyDetail = Object.values(PropertyDetailSaga).map(saga => fork(saga));
  

  yield all([...login, ...Register, ...Home, ...PropertyDetail]);
}
