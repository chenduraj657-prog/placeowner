import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, StyleSheet } from 'react-native';
import BottomTabNavigator from './BottomTabNavigator';

// Import all screens
import LoginRedux from '../Container/Login/Login-redux';
import RegisterRedux from '../Container/Register/Register-redux';
import Chat from '../Components/Screens/Chat';
import BuilderRegistration from '../Components/Screens/Builder/BuilderRegistration';
import postproperty from '../Components/Screens/Builder/PostProperty';
import Search from '../Components/Screens/Search';
import Valuation from '../Components/Screens/Valuation';
import MBprime from '../Components/Screens/MBPrime';
import You from '../Components/Screens/You';
import TopMatches from '../Components/Screens/TopMatches';
import Sales from '../Components/Screens/Sales';
import HomeLoan from '../Components/Screens/homeLoan';
import Filter from '../Components/Screens/Filter';
import SiteVisits from '../Components/Screens/SiteVisitsContent';
import Interiors from '../Components/Screens/InteriorsContent';
import PropertyDetail from '../Components/Screens/PropertyDetail';
import LoginMainRedux from '../Container/Login/LoginMain'; 
const Stack = createNativeStackNavigator();

export default function MainNavigator() {
  return (
    <View style={styles.container}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F5F5F5' },
        }}
        initialRouteName="Login"
      >
        <Stack.Screen name="Login" component={LoginMainRedux} />
        <Stack.Screen name="Register" component={RegisterRedux} />
        <Stack.Screen name="home" component={BottomTabNavigator} />
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="chat" component={Chat} />
        <Stack.Screen
          name="BuilderRegistration"
          component={BuilderRegistration}
        />
         <Stack.Screen name="PropertyDetail" component={PropertyDetail} />
        <Stack.Screen name="postproperty" component={postproperty} />
        <Stack.Screen name="search" component={Search} />
        <Stack.Screen name="topmatches" component={TopMatches} />
        <Stack.Screen name="valuation" component={Valuation} />
        <Stack.Screen name="mbprime" component={MBprime} />
        <Stack.Screen name="you" component={You} />
        <Stack.Screen name="sales" component={Sales} />
        <Stack.Screen name="Filter" component={Filter} />
        <Stack.Screen name="homeloan" component={HomeLoan} />
        <Stack.Screen name="sitevisits" component={SiteVisits} />
        <Stack.Screen name="interiors" component={Interiors} />
      </Stack.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});
