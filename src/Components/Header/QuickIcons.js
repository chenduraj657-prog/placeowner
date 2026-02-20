import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function QuickIcons({ navigation, activeTab, onTabChange }) {
  // If activeTab is not provided via props, use local state
  const [localActiveTab, setLocalActiveTab] = useState('homeloan');

  // Use props if provided, otherwise use local state
  const currentActiveTab = activeTab || localActiveTab;

  const handleTabPress = (tabName) => {
    // Update local state if no props provided
    if (!onTabChange) {
      setLocalActiveTab(tabName);
    } else {
      // Call parent callback if provided
      onTabChange(tabName);
    }
    
    // You can also emit an event or update context here
    console.log(`Tab switched to: ${tabName}`);
  };

  return (
    <View style={styles.quickIconsRow}>
      <TouchableOpacity 
        style={[
          styles.iconCircle, 
          currentActiveTab === 'valuation' && styles.activeIcon
        ]}
        onPress={() => handleTabPress('valuation')}
      >
        <Ionicons 
          name="pricetag-outline" 
          size={26} 
          color={currentActiveTab === 'valuation' ? '#8f0000' : '#243B8E'} 
        />
        {currentActiveTab === 'valuation' && (
          <View style={styles.activeIndicator} />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.iconCircle,
          currentActiveTab === 'sitevisits' && styles.activeIcon
        ]}
        onPress={() => handleTabPress('sitevisits')}
      >
        <Ionicons 
          name="location-outline" 
          size={26} 
          color={currentActiveTab === 'sitevisits' ? '#8f0000' : '#243B8E'} 
        />
        {currentActiveTab === 'sitevisits' && (
          <View style={styles.activeIndicator} />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.iconCircle,
          currentActiveTab === 'homeloan' && styles.activeIcon
        ]}
        onPress={() => handleTabPress('homeloan')}
      >
        <Ionicons 
          name="home-outline" 
          size={26} 
          color={currentActiveTab === 'homeloan' ? '#8f0000' : '#243B8E'} 
        />
        {currentActiveTab === 'homeloan' && (
          <View style={styles.activeIndicator} />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.iconCircle,
          currentActiveTab === 'interiors' && styles.activeIcon
        ]}
        onPress={() => handleTabPress('interiors')}
      >
        <MaterialCommunityIcons 
          name="home-city-outline" 
          size={26} 
          color={currentActiveTab === 'interiors' ? '#8f0000' : '#243B8E'} 
        />
        {currentActiveTab === 'interiors' && (
          <View style={styles.activeIndicator} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  quickIconsRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F7F9FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeIcon: {
    backgroundColor: '#FFE5E5',
    borderWidth: 2,
    borderColor: '#8f0000',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8f0000',
  },
});