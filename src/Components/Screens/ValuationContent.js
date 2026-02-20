import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const propertyTypes = [
  { id: '1', type: 'Apartment', value: '$450K', change: '+5.2%' },
  { id: '2', type: 'Villa', value: '$1.2M', change: '+7.8%' },
  { id: '3', type: 'Commercial', value: '$2.5M', change: '+4.5%' },
  { id: '4', type: 'Land', value: '$800K', change: '+3.2%' },
];

export default function ValuationContent() {
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>Property Valuation</Text>
      <Text style={styles.subtitle}>Get instant property valuation estimates</Text>
      
      <View style={styles.mainCard}>
        <Text style={styles.cardTitle}>Current Market Value</Text>
        <Text style={styles.value}>$450,000</Text>
        <Text style={styles.trend}>↑ 5.2% from last year</Text>
      </View>

      <Text style={styles.sectionTitle}>Property Type Breakdown</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.propertyRow}>
      <Text style={styles.propertyType}>{item.type}</Text>
      <View style={styles.propertyValues}>
        <Text style={styles.propertyValue}>{item.value}</Text>
        <Text style={[styles.propertyChange, { color: '#4CAF50' }]}>{item.change}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={propertyTypes}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={true}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    marginBottom: 20,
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
    marginBottom: 20,
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  value: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: 5,
  },
  trend: {
    fontSize: 14,
    color: '#4CAF50',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  propertyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
  },
  propertyType: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  propertyValues: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  propertyValue: {
    fontSize: 16,
    color: '#243B8E',
    fontWeight: '600',
    marginRight: 12,
  },
  propertyChange: {
    fontSize: 14,
    fontWeight: '600',
  },
  separator: {
    height: 10,
  },
});