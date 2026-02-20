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
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { homeActions } from '../../../Container/Home/Home-slice';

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
    return item.bedrooms || 'N/A';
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
        <Text style={styles.priceText}>
          {formatPrice(item.base_price)}
          {item.listing_type === 'rent' && 
            <Text style={styles.perMonth}>/mo</Text>
          }
        </Text>
      </View>

      {/* Property Type Tag */}
      <View style={styles.propertyTypeTag}>
        <Text style={styles.propertyTypeText}>
          {item.listing_type?.toUpperCase() ||
            item.property_type?.toUpperCase() ||
            'RENT'}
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

// Main Component
export default function RentContent({ navigation }) {
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [rentalProperties, setRentalProperties] = useState([]);
  const [visibleCount, setVisibleCount] = useState(9);
  const [favorites, setFavorites] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Get featured/rental properties from Redux store
  const { featuredProperties, loading } = useSelector(state => state.Home);

  useEffect(() => {
    // Fetch rental properties when component mounts
    dispatch(homeActions.fetchFeaturedPropertiesRequest());
  }, []);

  useEffect(() => {
    if (featuredProperties) {
      const transformedProperties = featuredProperties.map(property => ({
        ...property,
        favorite: favorites.includes(property.id),
        bathrooms: property.bathrooms || getBathroomsFromTitle(property.title),
        area: property.area || getAreaFromTitle(property.title),
        bedrooms: property.bedrooms || getBedroomsFromTitle(property.title),
        status: property.status || getRandomStatus(),
        property_type:
          property.property_type || property.listing_type || 'Apartment',
      }));
      setRentalProperties(transformedProperties);
    }
  }, [featuredProperties, favorites]);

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

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, rentalProperties.length));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(homeActions.fetchFeaturedPropertiesRequest());
    setRefreshing(false);
  };

  if (loading?.featured && !refreshing && rentalProperties.length === 0) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#243B8E" />
        <Text style={styles.loaderText}>Loading rental properties...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Properties for Rent</Text>
        <Text style={styles.subtitle}>
          {rentalProperties.length} rental properties found
        </Text>
      </View>

      {/* Properties Grid */}
      <FlatList
        data={rentalProperties.slice(0, visibleCount)}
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
            <Text style={styles.emptyText}>No rental properties found</Text>
            <Text style={styles.emptySubtext}>Pull down to refresh</Text>
          </View>
        }
        ListFooterComponent={
          visibleCount < rentalProperties.length ? (
            <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
              <Text style={styles.loadMoreText}>Load More Properties</Text>
            </TouchableOpacity>
          ) : null
        }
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
    padding: moderateScale(20),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: verticalScale(4),
  },
  subtitle: {
    fontSize: moderateScale(14),
    color: '#666',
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
  perMonth: {
    fontSize: moderateScale(10),
    color: 'rgba(255,255,255,0.8)',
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
});