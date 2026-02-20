import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar, View } from 'react-native';
import MainNavigator from './MainNavigator';
import ChatBot from '../Components/Chatbot';

function Navigation() {
  return (
    <SafeAreaProvider>
  <NavigationContainer>

    <MainNavigator />
  </NavigationContainer>
</SafeAreaProvider>

  );
}

export default Navigation;