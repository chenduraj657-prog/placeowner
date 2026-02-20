// src/screens/Filter.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Filter = ({ route, navigation }) => {
  const { filters } = route.params || {};
  
  // Extract places from filters, default to empty array
  const places = filters?.place || [];
  
  // Hardcoded property data
  const properties = [
    {
      id: 1,
      name: 'Sunset Villa',
      location: 'Koramangala',
      price: '₹1.2 Cr',
      bhk: '3 BHK',
      area: '1650 sq.ft',
      image: '🏠',
    },
    {
      id: 2,
      name: 'Greenwood Apartments',
      location: 'Indiranagar',
      price: '₹85 L',
      bhk: '2 BHK',
      area: '1250 sq.ft',
      image: '🏢',
    },
    {
      id: 3,
      name: 'Royal Residency',
      location: 'Bangalore',
      price: '₹2.5 Cr',
      bhk: '4 BHK',
      area: '2200 sq.ft',
      image: '🏰',
    },
    {
      id: 4,
      name: 'Lakeview Heights',
      location: 'Koramangala',
      price: '₹95 L',
      bhk: '3 BHK',
      area: '1550 sq.ft',
      image: '🏢',
    },
    {
      id: 5,
      name: 'Elite Enclave',
      location: 'Indiranagar',
      price: '₹1.5 Cr',
      bhk: '3 BHK',
      area: '1800 sq.ft',
      image: '🏠',
    },
  ];

  // Filter properties based on selected places
  const filteredProperties = properties.filter(property => 
    places.includes(property.location)
  );

  const getBhkText = (bhk) => {
    if (filters?.bhk) {
      return `${filters.bhk} BHK`;
    }
    return 'Any BHK';
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Filter Results</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Filter Summary Card */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>📍 Selected Areas</Text>
            <View style={styles.chipContainer}>
              {places.map((place, index) => (
                <View key={index} style={styles.chip}>
                  <Text style={styles.chipText}>{place}</Text>
                </View>
              ))}
            </View>
            
            {filters?.bhk && (
              <>
                <Text style={[styles.summaryTitle, { marginTop: 16 }]}>🏠 BHK</Text>
                <View style={styles.chipContainer}>
                  <View style={styles.chip}>
                    <Text style={styles.chipText}>{filters.bhk} BHK</Text>
                  </View>
                </View>
              </>
            )}
          </View>

          {/* Results Count */}
          <View style={styles.resultCountContainer}>
            <Text style={styles.resultCount}>
              Found {filteredProperties.length} Properties
            </Text>
          </View>

          {/* Properties List */}
          <View style={styles.propertiesContainer}>
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <TouchableOpacity 
                  key={property.id} 
                  style={styles.propertyCard}
                  onPress={() => navigation.navigate('PropertyDetail', { property })}
                >
                  <View style={styles.propertyImageContainer}>
                    <Text style={styles.propertyImage}>{property.image}</Text>
                  </View>
                  <View style={styles.propertyInfo}>
                    <Text style={styles.propertyName}>{property.name}</Text>
                    <View style={styles.locationContainer}>
                      <Ionicons name="location" size={16} color="#6B7280" />
                      <Text style={styles.propertyLocation}>{property.location}</Text>
                    </View>
                    <View style={styles.propertyDetails}>
                      <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="bed" size={16} color="#F96A38" />
                        <Text style={styles.detailText}>{property.bhk}</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Ionicons name="square" size={16} color="#F96A38" />
                        <Text style={styles.detailText}>{property.area}</Text>
                      </View>
                    </View>
                    <Text style={styles.propertyPrice}>{property.price}</Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.noResultsContainer}>
                <Ionicons name="sad-outline" size={60} color="#9CA3AF" />
                <Text style={styles.noResultsText}>No properties found in selected areas</Text>
                <TouchableOpacity 
                  style={styles.browseBtn}
                  onPress={() => navigation.navigate('Home')}
                >
                  <Text style={styles.browseBtnText}>Browse All Properties</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  header: {
    backgroundColor: '#243B8E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#243B8E',
    marginBottom: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#243B8E',
  },
  chipText: {
    color: '#243B8E',
    fontSize: 14,
    fontWeight: '500',
  },
  resultCountContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  resultCount: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  propertiesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  propertyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  propertyImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F7F9FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#DDE2E9',
  },
  propertyImage: {
    fontSize: 40,
  },
  propertyInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  propertyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#243B8E',
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  propertyLocation: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  propertyDetails: {
    flexDirection: 'row',
    marginBottom: 6,
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: '#4B5563',
  },
  propertyPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F96A38',
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
    marginBottom: 20,
    textAlign: 'center',
  },
  browseBtn: {
    backgroundColor: '#243B8E',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Filter;