import React from 'react';
import { View, StyleSheet } from 'react-native';
import Header from '../../Header/Header';
import SellContent from './SellContent';

export default function SellScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} />
      <View style={styles.content}>
        <SellContent />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
  },
});