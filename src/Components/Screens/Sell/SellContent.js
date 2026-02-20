import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SellContent() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sell Your Property</Text>
      <Text style={styles.subtitle}>List your property with us and reach thousands of buyers</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});