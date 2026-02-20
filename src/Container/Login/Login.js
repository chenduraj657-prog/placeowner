import { Text, View } from 'react-native';
import React, { Component } from 'react';
import Loginscreen from '../../Components/Screens/Login/Login';

export class Login extends Component {

  render() {
    const { Loginrequest } = this.props;
    
    return (
      <>
        <Loginscreen LoginRequest={Loginrequest} />
      </>
    );
  }
}

export default Login;
