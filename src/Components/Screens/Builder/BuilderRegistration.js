import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function BuilderRegistration() {
  const [selectedTransaction, setSelectedTransaction] = useState('');
  const [selectedProperty, setSelectedProperty] = useState('');
  const navigation = useNavigation();

  const transactionTypes = [
    'Rent/Lease',
    'Original Booking',
    'Pre-Launch',
    'Resale',
    'Others',
  ];

  const propertyTypes = [
    'Multistory Apartment',
    'Builder Floor Apartment',
    'Residential House',
    'Villa',
    'Residential Plot',
    'Penthouse',
    'Studio Apartment',
    'Commercial Office Space',
    'Office in IT Park/SEZ',
    'Commercial Shop',
    'Commercial Showroom',
    'Commercial Land',
    'Warehouse/Godown',
    'Industrial Land',
    'Industrial Building',
    'Industrial Shed',
    'Agriculture Land',
    'Farm House',
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* ------------ Header -------------- */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Builder Registration</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* -------- Office Address Section -------- */}
        <Text style={styles.sectionTitle}>Office Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Locality"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Address"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Contact Person Name"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Agency/Company Name"
          placeholderTextColor="#999"
        />

        {/* -------- Company Details Section -------- */}
        <Text style={styles.sectionTitle}>Company Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Brief Description of Your Business"
          placeholderTextColor="#999"
        />

        {/* -------- Dropdown (Operating Since) -------- */}
        <TouchableOpacity style={styles.dropdown}>
          <Text style={{ color: '#666' }}>Operating Since</Text>
        </TouchableOpacity>

        {/* -------- Transaction Type Grid -------- */}
        <Text style={styles.sectionTitle}>Transaction Type</Text>

        <View style={styles.gridRow}>
          {transactionTypes.map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.gridItem,
                selectedTransaction === item && styles.selectedGrid,
              ]}
              onPress={() => setSelectedTransaction(item)}
            >
              <Text style={styles.gridText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* -------- Property Type Grid -------- */}
        <Text style={styles.sectionTitle}>Types of Property</Text>

        <View style={styles.gridWrapper}>
          {propertyTypes.map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.propertyItem,
                selectedProperty === item && styles.selectedGrid,
              ]}
              onPress={() => setSelectedProperty(item)}
            >
              <Text style={styles.gridText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* -------- Done Button -------- */}
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => {
       navigation.navigate('MainTabs');

          }}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#243B8E', // Primary
    padding: 15,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  container: {
    padding: 15,
    paddingBottom: 80,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
    color: '#243B8E', // Primary
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9', // Secondary
    paddingVertical: 10,
    marginBottom: 15,
    fontSize: 15,
    color: '#243B8E', // Primary
  },

  dropdown: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9', // Secondary
    paddingVertical: 15,
  },

  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  gridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  gridItem: {
    borderWidth: 1,
    borderColor: '#DDE2E9', // Secondary
    padding: 12,
    width: '32%',
    margin: '1%',
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#F7F9FC', // background
  },

  propertyItem: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 12,
    width: '31%',
    margin: '1%',
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
  },

  gridText: {
    fontSize: 13,
    textAlign: 'center',
    color: '#243B8E',
  },

  selectedGrid: {
    backgroundColor: '#E2FAF5', // Light aqua
    borderColor: '#23A697', // Accent aqua
  },

  doneButton: {
    backgroundColor: '#F96A38', // CTA
    padding: 15,
    marginTop: 30,
    borderRadius: 5,
  },

  doneText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});
