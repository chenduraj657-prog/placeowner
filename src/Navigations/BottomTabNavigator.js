import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, View, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ChatBot from '../Components/Chatbot'; // Adjust the import path as needed

import HomeScreen from '../Components/Screens/Home/HomeScreen';
import BuyScreen from '../Components/Screens/Buy/BuyScreen';
import RentScreen from '../Components/Screens/Rent/RentScreen';
import SellScreen from '../Components/Screens/Sell/SellScreen';
import { TAB_BAR_HEIGHT } from '../Components/style/constants/dimensions';
const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
    const insets = useSafeAreaInsets();

    return (
        <View style={{ flex: 1 }}>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    // eslint-disable-next-line react/no-unstable-nested-components
                    tabBarIcon: ({ focused, color, size }) => {
                        const icons = {
                            Home: focused ? 'home' : 'home-outline',
                            Buy: focused ? 'cart' : 'cart-outline',
                            Rent: focused ? 'key' : 'key-outline',
                            Sell: focused ? 'cash' : 'cash-outline',
                        };

                        return (
                            <Ionicons name={icons[route.name]} size={size} color={color} />
                        );
                    },

                    tabBarActiveTintColor: '#243B8E',
                    tabBarInactiveTintColor: 'gray',

                    tabBarStyle: {
                        backgroundColor: '#fff',
                        borderTopWidth: 1,
                        borderTopColor: '#e0e0e0',
                        height: TAB_BAR_HEIGHT,
                        paddingTop: 5,
                    },

                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '500',
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Buy" component={BuyScreen} />
                <Tab.Screen name="Rent" component={RentScreen} />
                <Tab.Screen name="Sell" component={SellScreen} />
            </Tab.Navigator>

            {/* ChatBot with adjusted position to avoid bottom nav */}
            <View style={styles.chatBotWrapper}>
                <ChatBot />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    chatBotWrapper: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        top: 0,
        pointerEvents: 'box-none',
    },
});