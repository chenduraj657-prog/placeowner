import { View, Text } from 'react-native';
import React from 'react';
import Nagivation from './src/Navigations/Navigation';
import Store from './src/Store/Store';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <Provider store={Store}>
        <Nagivation />
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;
