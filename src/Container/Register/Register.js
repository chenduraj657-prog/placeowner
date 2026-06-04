import { Alert, Text, View } from 'react-native';
import React, { Component } from 'react';
import Registerscreens from '../../Components/Screens/Register/Register';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class Register extends Component {
  componentDidMount() {
    const { getRoleRequest } = this.props;
    getRoleRequest();
  }

  componentDidUpdate(Prevprops) {
    const { Registerdata, navigation } = this.props;
    if (Prevprops.Registerdata !== Registerdata) {
      if (Registerdata?.success) {
        const userData = {
          userId: Registerdata.userId,
          token: Registerdata.token,
          role: Registerdata.role,
        };
        AsyncStorage.setItem('userData', JSON.stringify(userData))
          .then(() => {
            console.log('User data saved successfully0001');
          })
          .catch(error => {
            console.log('Error saving data:', error);
          });
        if (Registerdata.role === '3') {
          navigation('BuilderRegistration');
          return;
        }
        Alert.alert(Registerdata.message);
        navigation('home');
      }
    }
  }
  render() {
    const { RegisterRequest, Roledata } = this.props;

    // console.log('Roledata',Roledata)
    return (
      <>
        <Registerscreens
          RegisterRequest={RegisterRequest}
          Roledata={Roledata}
        />
      </>
    );
  }
}

export default Register;
