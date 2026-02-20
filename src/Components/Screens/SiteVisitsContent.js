import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const mockVisits = [
  { id: '1', property: 'Modern Apartment', date: 'Tomorrow, 2:00 PM', status: 'Confirmed' },
  { id: '2', property: 'Luxury Villa', date: 'Fri, 3:30 PM', status: 'Pending' },
  { id: '3', property: 'Downtown Loft', date: 'Sat, 11:00 AM', status: 'Scheduled' },
  { id: '4', property: 'Beach House', date: 'Mon, 10:00 AM', status: 'Confirmed' },
  { id: '5', property: 'City Center Apartment', date: 'Tue, 4:00 PM', status: 'Pending' },
];

export default function SiteVisitsContent() {
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>Site Visits</Text>
      <Text style={styles.subtitle}>Your scheduled property visits</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.visitCard}>
      <Text style={styles.propertyName}>{item.property}</Text>
      <Text style={styles.visitDate}>{item.date}</Text>
      <View style={[
        styles.statusBadge, 
        { backgroundColor: item.status === 'Confirmed' ? '#4CAF50' : '#FFA726' }
      ]}>
        <Text style={styles.statusText}>{item.status}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={mockVisits}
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
    paddingBottom: 20, // Remove extra bottom padding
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
    marginBottom: 10,
  },
  visitCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  propertyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  visitDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  separator: {
    height: 12,
  },
});