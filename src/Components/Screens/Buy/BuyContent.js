import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,
  ActivityIndicator,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { homeActions } from '../../../Container/Home/Home-slice';
import Slider from '@react-native-community/slider';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive utilities
const guidelineBaseWidth = 375;
const scale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;
const verticalScale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;

// Property Card Component
const PropertyCard = ({ item, onPress, onFavoriteToggle }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const [isFavorite, setIsFavorite] = useState(item.favorite || false);

  const formatPrice = price => {
    if (!price) return 'Price on Request';
    const num = parseInt(price);
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Cr`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lac`;
    } else {
      return `₹${num.toLocaleString()}`;
    }
  };

  const handleFavoritePress = () => {
    setIsFavorite(!isFavorite);
    if (onFavoriteToggle) {
      onFavoriteToggle(item.id);
    }
  };

  const getBedrooms = () => {
    if (item.bedrooms) return `${item.bedrooms} Beds`;
    const title = item.title?.toLowerCase() || '';
    if (title.includes('studio')) return 'Studio';
    if (title.includes('1bhk') || title.includes('1 bhk')) return '1 Bed';
    if (title.includes('2bhk') || title.includes('2 bhk')) return '2 Beds';
    if (title.includes('3bhk') || title.includes('3 bhk')) return '3 Beds';
    if (title.includes('4bhk') || title.includes('4 bhk')) return '4+ Beds';
    return 'N/A';
  };

  return (
    <TouchableOpacity
      style={[styles.propertyCard, isTablet && styles.propertyCardTablet]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{
          uri:
            item.image_url ||
            item.images?.[0] ||
            'https://placehold.co/600x400',
        }}
        style={[styles.propertyImage, isTablet && styles.propertyImageTablet]}
        defaultSource={require('../../../assets/placeholder.jpg')}
      />

      {/* Price Tag */}
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>{formatPrice(item.base_price)}</Text>
      </View>

      {/* Property Type Tag */}
      <View style={styles.propertyTypeTag}>
        <Text style={styles.propertyTypeText}>
          {item.listing_type?.toUpperCase() ||
            item.property_type?.toUpperCase() ||
            'SALE'}
        </Text>
      </View>

      {/* Favorite Button */}
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={handleFavoritePress}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={24}
          color={isFavorite ? '#F96A38' : '#fff'}
        />
      </TouchableOpacity>

      <View style={styles.propertyInfo}>
        <Text style={styles.propertyTitle} numberOfLines={2}>
          {item.title ||
            `${item.property_type || 'Property'} in ${
              item.city || 'Bengaluru'
            }`}
        </Text>

        <View style={styles.locationContainer}>
          <Ionicons name="location-outline" size={scale(14)} color="#666" />
          <Text style={styles.propertyLocation} numberOfLines={1}>
            {item.city || 'Bengaluru'}, {item.state || 'Karnataka'}
          </Text>
        </View>

        <View style={styles.propertyFeatures}>
          <View style={styles.featureTag}>
            <Ionicons name="bed-outline" size={scale(12)} color="#666" />
            <Text style={styles.featureText}>{getBedrooms()}</Text>
          </View>
          <View style={styles.featureTag}>
            <Ionicons name="water-outline" size={scale(12)} color="#666" />
            <Text style={styles.featureText}>
              {item.bathrooms || '2'} Baths
            </Text>
          </View>
          <View style={styles.featureTag}>
            <Ionicons name="resize-outline" size={scale(12)} color="#666" />
            <Text style={styles.featureText}>{item.area || '1500'} sqft</Text>
          </View>
        </View>

        <View style={styles.propertyMeta}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {item.status || 'Ready to Move'}
            </Text>
          </View>
          <Text style={styles.propertyType}>
            {item.property_type || 'Apartment'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Filter Section Component
const FilterSection = ({ title, expanded, onToggle, children }) => (
  <View style={styles.filterSection}>
    <TouchableOpacity style={styles.sectionHeader} onPress={onToggle}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
      <Ionicons
        name={expanded ? 'chevron-up' : 'chevron-down'}
        size={20}
        color="#666"
      />
    </TouchableOpacity>
    {expanded && <View style={styles.sectionContent}>{children}</View>}
  </View>
);

// Checkbox Component
const Checkbox = ({ label, checked, onPress }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onPress}>
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <Ionicons name="checkmark" size={16} color="#fff" />}
    </View>
    <Text style={styles.checkboxLabel}>{label}</Text>
  </TouchableOpacity>
);

// Radio Button Component
const RadioButton = ({ label, selected, onPress }) => (
  <TouchableOpacity style={styles.radioContainer} onPress={onPress}>
    <View style={[styles.radio, selected && styles.radioSelected]}>
      {selected && <View style={styles.radioInner} />}
    </View>
    <Text style={styles.radioLabel}>{label}</Text>
  </TouchableOpacity>
);

// Filter Modal Component
const FilterModal = ({
  visible,
  onClose,
  filters,
  setFilters,
  applyFilters,
  clearFilters,
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [expandedSections, setExpandedSections] = useState({
    location: true,
    price: true,
    propertyType: true,
    bedrooms: true,
    status: true,
    amenities: true,
  });
  const [minSliderValue, setMinSliderValue] = useState(filters.minPrice);
  const [maxSliderValue, setMaxSliderValue] = useState(filters.maxPrice);

  useEffect(() => {
    setLocalFilters(filters);
    setMinSliderValue(filters.minPrice);
    setMaxSliderValue(filters.maxPrice);
  }, [filters]);

  const toggleSection = section => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (field, value) => {
    setLocalFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleMinSliderChange = value => {
    setMinSliderValue(value);
    if (value <= maxSliderValue) {
      handleFilterChange('minPrice', value);
    }
  };

  const handleMaxSliderChange = value => {
    setMaxSliderValue(value);
    if (value >= minSliderValue) {
      handleFilterChange('maxPrice', value);
    }
  };

  const handleApplyFilters = () => {
    setFilters(localFilters);
    applyFilters();
    onClose();
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      location: '',
      minPrice: 0,
      maxPrice: 50000000,
      propertyType: [],
      bedrooms: 'Any',
      status: 'Any',
      amenities: [],
    };
    setLocalFilters(clearedFilters);
    setMinSliderValue(0);
    setMaxSliderValue(50000000);
    setFilters(clearedFilters);
    clearFilters();
    onClose();
  };

  const propertyTypes = [
    'Apartment',
    'Villa',
    'Penthouse',
    'Farm House',
    'House',
    'Flat',
    'Bungalow',
    'Commercial',
    'Plot',
    'Residential',
    'Commercial Space',
    'Farmhouse',
  ];

  const bedroomOptions = ['Any', 'Studio', '1', '2', '3', '4+'];

  const statusOptions = [
    'Any',
    'Ready to Move',
    'Under Construction',
    'New Listing',
    'Resale',
  ];

  const amenitiesList = [
    'Swimming Pool',
    'Gym',
    'Parking',
    'Security',
    'Garden',
    'Clubhouse',
    'Lift',
    'Power Backup',
    'Water Supply',
    'Play Area',
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Location Filter */}
            <FilterSection
              title="Location"
              expanded={expandedSections.location}
              onToggle={() => toggleSection('location')}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter location (city, area, etc.)"
                value={localFilters.location}
                onChangeText={text => handleFilterChange('location', text)}
              />
            </FilterSection>

            {/* Price Range Filter */}
            <FilterSection
              title="Price Range (₹)"
              expanded={expandedSections.price}
              onToggle={() => toggleSection('price')}
            >
              <View style={styles.priceInputs}>
                <TextInput
                  style={[styles.input, styles.priceInput]}
                  placeholder="Min"
                  keyboardType="numeric"
                  value={localFilters.minPrice?.toString()}
                  onChangeText={text => {
                    const value = parseInt(text) || 0;
                    if (value <= localFilters.maxPrice) {
                      handleFilterChange('minPrice', value);
                      setMinSliderValue(value);
                    }
                  }}
                />
                <Text style={styles.priceSeparator}>to</Text>
                <TextInput
                  style={[styles.input, styles.priceInput]}
                  placeholder="Max"
                  keyboardType="numeric"
                  value={localFilters.maxPrice?.toString()}
                  onChangeText={text => {
                    const value = parseInt(text) || 50000000;
                    if (value >= localFilters.minPrice) {
                      handleFilterChange('maxPrice', value);
                      setMaxSliderValue(value);
                    }
                  }}
                />
              </View>

              {/* Range Sliders */}
              <View style={styles.sliderContainer}>
                <Text style={styles.sliderLabel}>
                  Min: ₹{(localFilters.minPrice / 100000).toFixed(1)} Lac
                </Text>
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={50000000}
                  step={100000}
                  value={minSliderValue}
                  onValueChange={handleMinSliderChange}
                  minimumTrackTintColor="#243B8E"
                  maximumTrackTintColor="#ddd"
                  thumbTintColor="#243B8E"
                />
                <Text style={styles.sliderLabel}>
                  Max: ₹{(localFilters.maxPrice / 100000).toFixed(1)} Lac
                </Text>
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={50000000}
                  step={100000}
                  value={maxSliderValue}
                  onValueChange={handleMaxSliderChange}
                  minimumTrackTintColor="#243B8E"
                  maximumTrackTintColor="#ddd"
                  thumbTintColor="#243B8E"
                />
              </View>
            </FilterSection>

            {/* Property Type Filter */}
            <FilterSection
              title="Property Type"
              expanded={expandedSections.propertyType}
              onToggle={() => toggleSection('propertyType')}
            >
              <View style={styles.checkboxGroup}>
                {propertyTypes.map(type => (
                  <Checkbox
                    key={type}
                    label={type}
                    checked={localFilters.propertyType?.includes(type)}
                    onPress={() => {
                      const newTypes = localFilters.propertyType?.includes(type)
                        ? localFilters.propertyType.filter(t => t !== type)
                        : [...(localFilters.propertyType || []), type];
                      handleFilterChange('propertyType', newTypes);
                    }}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Bedrooms Filter */}
            <FilterSection
              title="Bedrooms"
              expanded={expandedSections.bedrooms}
              onToggle={() => toggleSection('bedrooms')}
            >
              <View style={styles.radioGroup}>
                {bedroomOptions.map(option => (
                  <RadioButton
                    key={option}
                    label={
                      option === 'Any'
                        ? 'Any'
                        : `${option} ${option === 'Studio' ? '' : 'Beds'}`
                    }
                    selected={localFilters.bedrooms === option}
                    onPress={() => handleFilterChange('bedrooms', option)}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Status Filter */}
            <FilterSection
              title="Status"
              expanded={expandedSections.status}
              onToggle={() => toggleSection('status')}
            >
              <View style={styles.radioGroup}>
                {statusOptions.map(option => (
                  <RadioButton
                    key={option}
                    label={option}
                    selected={localFilters.status === option}
                    onPress={() => handleFilterChange('status', option)}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Amenities Filter */}
            <FilterSection
              title="Amenities"
              expanded={expandedSections.amenities}
              onToggle={() => toggleSection('amenities')}
            >
              <View style={styles.checkboxGroup}>
                {amenitiesList.map(amenity => (
                  <Checkbox
                    key={amenity}
                    label={amenity}
                    checked={localFilters.amenities?.includes(amenity)}
                    onPress={() => {
                      const newAmenities = localFilters.amenities?.includes(
                        amenity,
                      )
                        ? localFilters.amenities.filter(a => a !== amenity)
                        : [...(localFilters.amenities || []), amenity];
                      handleFilterChange('amenities', newAmenities);
                    }}
                  />
                ))}
              </View>
            </FilterSection>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearFilters}
            >
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={handleApplyFilters}
            >
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Main Component
export default function BuyContent({ navigation }) {
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [filters, setFilters] = useState({
    location: '',
    minPrice: 0,
    maxPrice: 50000000,
    propertyType: [],
    bedrooms: 'Any',
    status: 'Any',
    amenities: [],
  });

  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Get buy properties from Redux store
  const { buyProperties, loading: storeLoading } = useSelector(
    state => state.Home,
  );

  useEffect(() => {
    // Fetch properties when component mounts
    dispatch(homeActions.fetchBuyPropertiesRequest());
  }, []);

  useEffect(() => {
    if (buyProperties) {
      const transformedProperties = buyProperties.map(property => ({
        ...property,
        favorite: favorites.includes(property.id),
        bathrooms: property.bathrooms || getBathroomsFromTitle(property.title),
        area: property.area || getAreaFromTitle(property.title),
        bedrooms: property.bedrooms || getBedroomsFromTitle(property.title),
        status: property.status || getRandomStatus(),
        property_type:
          property.property_type || property.listing_type || 'Apartment',
      }));
      setFilteredProperties(transformedProperties);
    }
  }, [buyProperties, favorites]);

  // Helper functions to extract data from title
  const getBedroomsFromTitle = title => {
    if (!title) return '3';
    const titleLower = title.toLowerCase();
    if (titleLower.includes('1bhk') || titleLower.includes('1 bhk')) return '1';
    if (titleLower.includes('2bhk') || titleLower.includes('2 bhk')) return '2';
    if (titleLower.includes('3bhk') || titleLower.includes('3 bhk')) return '3';
    if (titleLower.includes('4bhk') || titleLower.includes('4 bhk')) return '4';
    return '3';
  };

  const getBathroomsFromTitle = title => {
    if (!title) return '2';
    const bedrooms = parseInt(getBedroomsFromTitle(title));
    return (bedrooms === 1 ? '1' : bedrooms === 2 ? '2' : '3').toString();
  };

  const getAreaFromTitle = title => {
    if (!title) return '1500';
    const bedrooms = parseInt(getBedroomsFromTitle(title));
    return (
      bedrooms === 1 ? '800' : bedrooms === 2 ? '1200' : '1800'
    ).toString();
  };

  const getRandomStatus = () => {
    const statuses = [
      'Ready to Move',
      'Under Construction',
      'New Listing',
      'Resale',
    ];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  const toggleFavorite = propertyId => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId],
    );
  };

  const applyFilters = () => {
    setLoading(true);

    setTimeout(() => {
      let filtered = [...(buyProperties || [])];

      // Filter by location
      if (filters.location) {
        const searchTerm = filters.location.toLowerCase();
        filtered = filtered.filter(
          p =>
            p.city?.toLowerCase().includes(searchTerm) ||
            p.state?.toLowerCase().includes(searchTerm) ||
            p.title?.toLowerCase().includes(searchTerm) ||
            p.address?.toLowerCase().includes(searchTerm),
        );
      }

      // Filter by price
      filtered = filtered.filter(p => {
        const price = parseFloat(p.base_price || 0);
        return price >= filters.minPrice && price <= filters.maxPrice;
      });

      // Filter by property type
      if (filters.propertyType.length > 0) {
        filtered = filtered.filter(p => {
          const propType = p.property_type || p.listing_type || '';
          return filters.propertyType.some(type =>
            propType.toLowerCase().includes(type.toLowerCase()),
          );
        });
      }

      // Filter by bedrooms
      if (filters.bedrooms !== 'Any') {
        filtered = filtered.filter(p => {
          const beds = getBedroomsFromTitle(p.title);

          if (filters.bedrooms === 'Studio') {
            return p.title?.toLowerCase().includes('studio');
          } else if (filters.bedrooms === '4+') {
            return parseInt(beds) >= 4;
          } else {
            return beds === filters.bedrooms;
          }
        });
      }

      // Filter by status
      if (filters.status !== 'Any') {
        filtered = filtered.filter(p => {
          const status = p.status || getRandomStatus();
          return status === filters.status;
        });
      }

      // Filter by amenities (simplified for demo)
      if (filters.amenities.length > 0) {
        // In a real app, you would check actual amenities data
        // For demo, we'll return a subset of properties
        filtered = filtered.filter((_, index) => index % 2 === 0);
      }

      // Transform filtered properties
      const transformedFiltered = filtered.map(property => ({
        ...property,
        favorite: favorites.includes(property.id),
        bathrooms: property.bathrooms || getBathroomsFromTitle(property.title),
        area: property.area || getAreaFromTitle(property.title),
        bedrooms: property.bedrooms || getBedroomsFromTitle(property.title),
        status: property.status || getRandomStatus(),
        property_type:
          property.property_type || property.listing_type || 'Apartment',
      }));

      setFilteredProperties(transformedFiltered);
      setVisibleCount(9);
      setLoading(false);
    }, 500);
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      minPrice: 0,
      maxPrice: 50000000,
      propertyType: [],
      bedrooms: 'Any',
      status: 'Any',
      amenities: [],
    });

    if (buyProperties) {
      const transformedProperties = buyProperties.map(property => ({
        ...property,
        favorite: favorites.includes(property.id),
        bathrooms: property.bathrooms || getBathroomsFromTitle(property.title),
        area: property.area || getAreaFromTitle(property.title),
        bedrooms: property.bedrooms || getBedroomsFromTitle(property.title),
        status: property.status || getRandomStatus(),
        property_type:
          property.property_type || property.listing_type || 'Apartment',
      }));
      setFilteredProperties(transformedProperties);
    }
  };

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, filteredProperties.length));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(homeActions.fetchBuyPropertiesRequest());
    setRefreshing(false);
  };

  if (storeLoading && !refreshing && filteredProperties.length === 0) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#243B8E" />
        <Text style={styles.loaderText}>Loading properties...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Title and Filter Button Side by Side */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Properties for Sale</Text>
            <Text style={styles.subtitle}>
              {filteredProperties.length} properties found
            </Text>
          </View>
          
          {/* Filter Button */}
          <TouchableOpacity
            style={styles.headerFilterButton}
            onPress={() => setShowFilterModal(true)}
          >
            <Ionicons name="options-outline" size={20} color="#fff" />
            {(filters.location ||
              filters.propertyType.length > 0 ||
              filters.bedrooms !== 'Any' ||
              filters.status !== 'Any' ||
              filters.amenities.length > 0 ||
              filters.minPrice > 0 ||
              filters.maxPrice < 50000000) && (
              <View style={styles.headerFilterBadge} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Properties Grid */}
      <FlatList
        data={filteredProperties.slice(0, visibleCount)}
        keyExtractor={item => item.id?.toString()}
        renderItem={({ item }) => (
          <PropertyCard
            item={item}
            onPress={() =>
              navigation.navigate('PropertyDetail', { property: item })
            }
            onFavoriteToggle={toggleFavorite}
          />
        )}
        numColumns={isTablet ? 2 : 1}
        key={isTablet ? 'tablet' : 'phone'}
        columnWrapperStyle={isTablet ? styles.columnWrapper : undefined}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="home-outline" size={scale(64)} color="#ccc" />
            <Text style={styles.emptyText}>No properties found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            <TouchableOpacity
              style={styles.clearFilterButton}
              onPress={clearFilters}
            >
              <Text style={styles.clearFilterText}>Clear All Filters</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          visibleCount < filteredProperties.length ? (
            <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
              <Text style={styles.loadMoreText}>Load More Properties</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      {/* Filter Modal */}
      <FilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        filters={filters}
        setFilters={setFilters}
        applyFilters={applyFilters}
        clearFilters={clearFilters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loaderText: {
    marginTop: verticalScale(12),
    fontSize: moderateScale(14),
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: verticalScale(2),
  },
  subtitle: {
    fontSize: moderateScale(12),
    color: '#666',
  },
  headerFilterButton: {
    backgroundColor: '#243B8E',
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: moderateScale(12),
    position: 'relative',
  },
  headerFilterBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: '#F96A38',
    borderWidth: 2,
    borderColor: '#fff',
  },
  listContainer: {
    padding: moderateScale(16),
    paddingBottom: verticalScale(20),
  },
  propertyCard: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    marginBottom: verticalScale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  propertyCardTablet: {
    flex: 1,
    marginHorizontal: moderateScale(8),
  },
  propertyImage: {
    width: '100%',
    height: verticalScale(200),
    position: 'relative',
  },
  propertyImageTablet: {
    height: verticalScale(240),
  },
  priceTag: {
    position: 'absolute',
    top: moderateScale(12),
    left: moderateScale(12),
    backgroundColor: '#243B8E',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(8),
  },
  priceText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  propertyTypeTag: {
    position: 'absolute',
    top: moderateScale(12),
    right: moderateScale(12),
    backgroundColor: '#F96A38',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(8),
  },
  propertyTypeText: {
    color: '#fff',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  favoriteButton: {
    position: 'absolute',
    bottom: moderateScale(12),
    right: moderateScale(12),
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  propertyInfo: {
    padding: moderateScale(16),
  },
  propertyTitle: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(8),
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  propertyLocation: {
    fontSize: moderateScale(12),
    color: '#666',
    marginLeft: moderateScale(4),
    flex: 1,
  },
  propertyFeatures: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginBottom: verticalScale(12),
  },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: moderateScale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(4),
  },
  featureText: {
    fontSize: moderateScale(10),
    color: '#666',
    marginLeft: moderateScale(2),
  },
  propertyMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    backgroundColor: '#E8F0FE',
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(4),
  },
  statusText: {
    fontSize: moderateScale(10),
    color: '#243B8E',
    fontWeight: '500',
  },
  propertyType: {
    fontSize: moderateScale(12),
    color: '#999',
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(40),
  },
  emptyText: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
    marginTop: verticalScale(16),
  },
  emptySubtext: {
    fontSize: moderateScale(14),
    color: '#999',
    marginTop: verticalScale(8),
    marginBottom: verticalScale(20),
  },
  clearFilterButton: {
    paddingHorizontal: moderateScale(20),
    paddingVertical: verticalScale(12),
    backgroundColor: '#243B8E',
    borderRadius: moderateScale(8),
  },
  clearFilterText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  loadMoreButton: {
    backgroundColor: '#fff',
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(8),
    alignItems: 'center',
    marginTop: verticalScale(16),
    borderWidth: 1,
    borderColor: '#243B8E',
  },
  loadMoreText: {
    color: '#243B8E',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(20),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#333',
  },
  modalFooter: {
    flexDirection: 'row',
    padding: moderateScale(20),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  clearButton: {
    flex: 1,
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: '#243B8E',
    marginRight: moderateScale(8),
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#243B8E',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  applyButton: {
    flex: 2,
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(8),
    backgroundColor: '#243B8E',
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  filterSection: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(16),
  },
  sectionHeaderText: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
  },
  sectionContent: {
    padding: moderateScale(16),
    paddingTop: 0,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(10),
    fontSize: moderateScale(14),
  },
  priceInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  priceInput: {
    flex: 1,
  },
  priceSeparator: {
    marginHorizontal: moderateScale(8),
    color: '#666',
  },
  sliderContainer: {
    marginTop: verticalScale(8),
  },
  slider: {
    width: '100%',
    height: verticalScale(40),
  },
  sliderLabel: {
    fontSize: moderateScale(12),
    color: '#666',
    marginBottom: verticalScale(4),
  },
  checkboxGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: verticalScale(12),
  },
  checkbox: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderRadius: moderateScale(4),
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#243B8E',
    borderColor: '#243B8E',
  },
  checkboxLabel: {
    fontSize: moderateScale(12),
    color: '#333',
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '33.33%',
    marginBottom: verticalScale(12),
  },
  radio: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#243B8E',
  },
  radioInner: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: '#243B8E',
  },
  radioLabel: {
    fontSize: moderateScale(12),
    color: '#333',
  },
});