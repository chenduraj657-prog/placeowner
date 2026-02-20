import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function InteriorsContent() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Home Interiors</Text>
      <Text style={styles.subtitle}>Design ideas and inspiration</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Styles</Text>
        <View style={styles.styleGrid}>
          {['Modern', 'Minimalist', 'Traditional', 'Industrial'].map((style) => (
            <View key={style} style={styles.styleCard}>
              <Text style={styles.styleText}>{style}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Services</Text>
        {['Interior Design Consultation', 'Furniture Customization', 'Home Staging'].map((service) => (
          <View key={service} style={styles.serviceCard}>
            <Text style={styles.serviceText}>{service}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  styleCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  styleText: {
    fontSize: 16,
    color: '#243B8E',
    fontWeight: '500',
  },
  serviceCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#F96A38',
  },
  serviceText: {
    fontSize: 16,
    color: '#333',
  },
});