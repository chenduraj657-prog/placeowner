import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,Animated
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { homeActions } from '../../../Container/Home/Home-slice';
import { HomeSkeleton } from '../../Skeleton/HomeSkeleton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive sizing utilities
const guidelineBaseWidth = 375;
const scale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;
const verticalScale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;

// Consistent card width for all horizontal cards
const getCardWidth = isTablet => {
  return isTablet ? moderateScale(320) : moderateScale(260);
};
// Why Choose Us Card Component
const WhyChooseUsCard = ({ icon, title, description, index }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        delay: index * 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Different colors for each card
  const colors = [
    { bg: '#E8F0FE', icon: '#243B8E', accent: '#243B8E' }, // Blue theme
    { bg: '#FEF3E2', icon: '#F96A38', accent: '#F96A38' }, // Orange theme
    { bg: '#E6F7E6', icon: '#4CAF50', accent: '#4CAF50' }, // Green theme
  ];

  const colorScheme = colors[index % colors.length];

  return (
    <Animated.View
      style={[
        styles.whyChooseCard,
        isTablet && styles.whyChooseCardTablet,
        { backgroundColor: colorScheme.bg },
        {
          opacity: fadeAnim,
          transform: [{ translateY }],
        },
      ]}
    >
      <View
        style={[
          styles.whyChooseIconContainer,
          { backgroundColor: colorScheme.icon },
        ]}
      >
        <Ionicons name={icon} size={isTablet ? 32 : 28} color="#fff" />
      </View>
      <Text
        style={[styles.whyChooseTitle, isTablet && styles.whyChooseTitleTablet]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.whyChooseDescription,
          isTablet && styles.whyChooseDescriptionTablet,
        ]}
      >
        {description}
      </Text>
      <View
        style={[
          styles.whyChooseAccent,
          { backgroundColor: colorScheme.accent },
        ]}
      />
    </Animated.View>
  );
};

const PropertyCard = ({ item, onPress }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <TouchableOpacity
      style={[styles.propertyCard, isTablet && styles.propertyCardTablet]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.image_url || item.images?.[0] }}
        style={[styles.propertyImage, isTablet && styles.propertyImageTablet]}
        defaultSource={require('../../../assets/placeholder.jpg')}
      />
      <View style={styles.propertyOverlay}>
        <View style={styles.propertyTypeBadge}>
          <Text style={styles.propertyTypeText}>
            {item.property_type?.toUpperCase() || 'PROPERTY'}
          </Text>
        </View>
      </View>
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.propertyPrice}>
            ₹{parseInt(item.base_price).toLocaleString()}
          </Text>
          {item.listing_type === 'rent' && (
            <Text style={styles.perMonth}>/mo</Text>
          )}
        </View>
        <View style={styles.locationContainer}>
          <Ionicons name="location-outline" size={scale(14)} color="#666" />
          <Text style={styles.propertyLocation} numberOfLines={1}>
            {item.city}, {item.state}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Reusable Horizontal Card Component (for all horizontal lists)
const HorizontalPropertyCard = ({ item, onPress, variant = 'flat' }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const cardWidth = getCardWidth(isTablet);
  const isRent = item.listing_type === 'rent';

  // Different styles based on variant
  const getBadgeColor = () => {
    switch (variant) {
      case 'readyToMove':
        return '#4CAF50';
      case 'flat':
        return '#243B8E';
      case 'buy':
        return '#9C27B0'; // Purple for buy properties
      case 'featured':
        return '#F96A38';
      default:
        return '#243B8E';
    }
  };

  const getPriceColor = () => {
    switch (variant) {
      case 'readyToMove':
        return '#4CAF50';
      case 'flat':
        return '#F96A38';
      case 'buy':
        return '#9C27B0'; // Purple for buy properties
      case 'featured':
        return '#243B8E';
      default:
        return '#243B8E';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.horizontalCard,
        isTablet && styles.horizontalCardTablet,
        { width: cardWidth },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.image_url || item.images?.[0] }}
        style={[
          styles.horizontalCardImage,
          isTablet && styles.horizontalCardImageTablet,
        ]}
        defaultSource={require('../../../assets/placeholder.jpg')}
      />

      {/* Overlay Badges */}
      <View style={styles.horizontalCardOverlay}>
        <View style={[styles.badge, { backgroundColor: getBadgeColor() }]}>
          <Text style={styles.badgeText}>
            {item.property_type?.toUpperCase() ||
              (variant === 'buy'
                ? 'SALE'
                : variant === 'flat'
                ? 'FLAT'
                : variant === 'readyToMove'
                ? isRent
                  ? 'RENT'
                  : 'SALE'
                : 'PROPERTY')}
          </Text>
        </View>
      </View>

      {/* Card Content */}
      <View style={styles.horizontalCardInfo}>
        <Text style={styles.horizontalCardTitle} numberOfLines={1}>
          {item.title}
        </Text>

        <View style={styles.priceContainer}>
          <Text
            style={[styles.horizontalCardPrice, { color: getPriceColor() }]}
          >
            ₹{parseInt(item.base_price).toLocaleString()}
          </Text>
          {isRent && <Text style={styles.perMonth}>/mo</Text>}
        </View>

        <View style={styles.locationContainer}>
          <Ionicons name="location-outline" size={scale(12)} color="#666" />
          <Text style={styles.horizontalCardLocation} numberOfLines={1}>
            {item.city}
          </Text>
        </View>

        {/* Features for Ready to Move */}
        {variant === 'readyToMove' && (
          <View style={styles.propertyFeatures}>
            <View style={styles.featureTag}>
              <Ionicons name="bed-outline" size={scale(12)} color="#666" />
              <Text style={styles.featureText}>3 BHK</Text>
            </View>
            <View style={styles.featureTag}>
              <Ionicons name="resize-outline" size={scale(12)} color="#666" />
              <Text style={styles.featureText}>1500 sqft</Text>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

// Responsive Stat Box
const StatBox = ({ number, label, icon }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <View style={styles.statBox}>
      <Ionicons
        name={icon}
        size={isTablet ? scale(28) : scale(24)}
        color="#F96A38"
      />
      <Text style={[styles.statNumber, isTablet && styles.statNumberTablet]}>
        {number}+
      </Text>
      <Text style={[styles.statLabel, isTablet && styles.statLabelTablet]}>
        {label}
      </Text>
    </View>
  );
};

// Responsive Category Card
const CategoryCard = ({ icon, label, onPress }) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <TouchableOpacity
      style={[styles.categoryCard, isTablet && styles.categoryCardTablet]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[styles.categoryIcon, isTablet && styles.categoryIconTablet]}
      >
        <Ionicons
          name={icon}
          size={isTablet ? scale(28) : scale(24)}
          color="#243B8E"
        />
      </View>
      <Text
        style={[styles.categoryLabel, isTablet && styles.categoryLabelTablet]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default function HomeContent({ navigation }) {
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  // Get home state from Redux - Add buyProperties here
  const {
    featuredProperties,
    flatsForSale,
    readyToMoveFlats,
    buyProperties,
    stats,
    loading,
  } = useSelector(state => state.Home);

  useEffect(() => {
    // Fetch data when component mounts - Add fetchBuyPropertiesRequest
    dispatch(homeActions.fetchFeaturedPropertiesRequest());
    dispatch(homeActions.fetchBuyPropertiesRequest());
    dispatch(homeActions.fetchFlatsForSaleRequest());
    dispatch(homeActions.fetchReadyToMoveFlatsRequest());
    dispatch(homeActions.fetchStatsRequest());
  }, [dispatch]);

  const categories = [
    {
      id: '1',
      icon: 'business-outline',
      label: 'Apartments',
      screen: 'Buy',
      filter: 'apartment',
    },
    {
      id: '2',
      icon: 'home-outline',
      label: 'Villas',
      screen: 'Buy',
      filter: 'villa',
    },
    {
      id: '3',
      icon: 'key-outline',
      label: 'Plots',
      screen: 'Buy',
      filter: 'plot',
    },
    {
      id: '4',
      icon: 'business-outline',
      label: 'Commercial',
      screen: 'Buy',
      filter: 'commercial',
    },
  ];

  const handleCategoryPress = category => {
    navigation.navigate('Buy', {
      propertyType: category.filter,
      listingType: 'sale',
    });
  };

  const handleViewAllFlats = () => {
    navigation.navigate('Buy', {
      listingType: 'sale',
      propertyType: 'apartment',
    });
  };

  const handleViewAllReadyToMove = () => {
    navigation.navigate('Buy', {
      readyToMove: true,
    });
  };

  const handleViewAllBuyProperties = () => {
    navigation.navigate('Buy');
  };

  const renderHeader = () => (
    <View>
      <View
        style={[
          styles.headerContainer,
          isTablet && styles.headerContainerTablet,
        ]}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <View>
            <Text style={[styles.greeting, isTablet && styles.greetingTablet]}>
              Welcome Back! 👋
            </Text>
            <Text style={[styles.title, isTablet && styles.titleTablet]}>
              Find Your Dream Home
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.notificationBtn,
              isTablet && styles.notificationBtnTablet,
            ]}
            activeOpacity={0.7}
          >
            <Ionicons
              name="notifications-outline"
              size={isTablet ? scale(28) : scale(24)}
              color="#243B8E"
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={[styles.searchBar, isTablet && styles.searchBarTablet]}
          onPress={() => navigation.navigate('search')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="search-outline"
            size={isTablet ? scale(22) : scale(20)}
            color="#999"
          />
          <Text
            style={[styles.searchText, isTablet && styles.searchTextTablet]}
          >
            Search properties...
          </Text>
        </TouchableOpacity>

        {/* Stats Container */}
        <View
          style={[
            styles.statsContainer,
            isTablet && styles.statsContainerTablet,
          ]}
        >
          <StatBox
            number={stats?.properties || 250}
            label="Properties"
            icon="home-outline"
          />
          <StatBox
            number={stats?.builders || 100}
            label="Builders"
            icon="people-outline"
          />
          <StatBox
            number={stats?.clients || 1000}
            label="Happy Clients"
            icon="heart-outline"
          />
        </View>

        {/* Categories Section */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                isTablet && styles.sectionTitleTablet,
              ]}
            >
              Browse Categories
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Buy')}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.seeAllText, isTablet && styles.seeAllTextTablet]}
              >
                See All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <CategoryCard
                icon={item.icon}
                label={item.label}
                onPress={() => handleCategoryPress(item)}
              />
            )}
            contentContainerStyle={[
              styles.categoriesList,
              isTablet && styles.categoriesListTablet,
            ]}
          />
        </View>
      </View>

      {/* Buy Properties Section - First */}
      {buyProperties?.length > 0 && (
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <View
            style={[
              styles.sectionHeader,
              isTablet && styles.sectionHeaderTablet,
              styles.sectionHeaderPadding,
            ]}
          >
            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  isTablet && styles.sectionTitleTablet,
                ]}
              >
                Properties for Sale
              </Text>
              <Text
                style={[
                  styles.sectionSubtitle,
                  isTablet && styles.sectionSubtitleTablet,
                ]}
              >
                Exclusive listings for you
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleViewAllBuyProperties}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.seeAllText, isTablet && styles.seeAllTextTablet]}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={buyProperties}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id?.toString()}
            renderItem={({ item }) => (
              <HorizontalPropertyCard
                item={item}
                variant="buy"
                onPress={() =>
                  navigation.navigate('PropertyDetail', { property: item })
                }
              />
            )}
            contentContainerStyle={[
              styles.horizontalList,
              isTablet && styles.horizontalListTablet,
              styles.listPadding,
            ]}
            ListEmptyComponent={
              <View
                style={[styles.emptyHorizontal, styles.emptyHorizontalMargin]}
              >
                <Text style={styles.emptyText}>No properties available</Text>
              </View>
            }
          />
        </View>
      )}

      {/* Ready to Move Flats Section - Second */}
      {readyToMoveFlats?.length > 0 && (
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <View
            style={[
              styles.sectionHeader,
              isTablet && styles.sectionHeaderTablet,
              styles.sectionHeaderPadding,
            ]}
          >
            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  isTablet && styles.sectionTitleTablet,
                ]}
              >
                Ready to Move
              </Text>
              <Text
                style={[
                  styles.sectionSubtitle,
                  isTablet && styles.sectionSubtitleTablet,
                ]}
              >
                Move in immediately
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleViewAllReadyToMove}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.seeAllText, isTablet && styles.seeAllTextTablet]}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={readyToMoveFlats}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id?.toString()}
            renderItem={({ item }) => (
              <HorizontalPropertyCard
                item={item}
                variant="readyToMove"
                onPress={() =>
                  navigation.navigate('PropertyDetail', { property: item })
                }
              />
            )}
            contentContainerStyle={[
              styles.horizontalList,
              isTablet && styles.horizontalListTablet,
              styles.listPadding,
            ]}
            ListEmptyComponent={
              <View
                style={[styles.emptyHorizontal, styles.emptyHorizontalMargin]}
              >
                <Text style={styles.emptyText}>
                  No ready to move flats available
                </Text>
              </View>
            }
          />
        </View>
      )}

      {/* Flats for Sale Section - Third */}
      {flatsForSale?.length > 0 && (
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <View
            style={[
              styles.sectionHeader,
              isTablet && styles.sectionHeaderTablet,
              styles.sectionHeaderPadding,
            ]}
          >
            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  isTablet && styles.sectionTitleTablet,
                ]}
              >
                Flats for Sale
              </Text>
              <Text
                style={[
                  styles.sectionSubtitle,
                  isTablet && styles.sectionSubtitleTablet,
                ]}
              >
                Best deals in your area
              </Text>
            </View>
            <TouchableOpacity onPress={handleViewAllFlats} activeOpacity={0.7}>
              <Text
                style={[styles.seeAllText, isTablet && styles.seeAllTextTablet]}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={flatsForSale}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id?.toString()}
            renderItem={({ item }) => (
              <HorizontalPropertyCard
                item={item}
                variant="flat"
                onPress={() =>
                  navigation.navigate('PropertyDetail', { property: item })
                }
              />
            )}
            contentContainerStyle={[
              styles.horizontalList,
              isTablet && styles.horizontalListTablet,
              styles.listPadding,
            ]}
            ListEmptyComponent={
              <View
                style={[styles.emptyHorizontal, styles.emptyHorizontalMargin]}
              >
                <Text style={styles.emptyText}>No flats available</Text>
              </View>
            }
          />
        </View>
      )}

      {/* Featured Properties Section - Fourth */}
      <View
        style={[
          styles.featuredSection,
          isTablet && styles.featuredSectionTablet,
        ]}
      >
        <View
          style={[
            styles.sectionHeader,
            isTablet && styles.sectionHeaderTablet,
            styles.sectionHeaderPadding,
          ]}
        >
          <View>
            <Text
              style={[
                styles.sectionTitle,
                isTablet && styles.sectionTitleTablet,
              ]}
            >
              Rent Properties
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                isTablet && styles.sectionSubtitleTablet,
              ]}
            >
              Recommended for rent
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Rent')}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.seeAllText, isTablet && styles.seeAllTextTablet]}
            >
              View All
            </Text>
          </TouchableOpacity>
        </View>
      </View>
     
    </View>
    
  );

  const renderItem = ({ item }) => (
    <PropertyCard
      item={item}
      onPress={() => navigation.navigate('PropertyDetail', { property: item })}
    />
  );

  // Show skeleton loader while loading - Add buyProperties to loading check
  if (
    loading?.featured ||
    loading?.buyProperties ||
    loading?.flatsForSale ||
    loading?.readyToMove
  ) {
    return <HomeSkeleton />;
  }

  return (
    <FlatList
      data={featuredProperties}
      keyExtractor={item => item.id?.toString() || Math.random().toString()}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={[
        styles.container,
        isTablet && styles.containerTablet,
      ]}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Ionicons
            name="home-outline"
            size={isTablet ? scale(80) : scale(64)}
            color="#ccc"
          />
          <Text style={[styles.emptyText, isTablet && styles.emptyTextTablet]}>
            No properties found
          </Text>
          <TouchableOpacity
            style={[
              styles.refreshButton,
              isTablet && styles.refreshButtonTablet,
            ]}
            onPress={() => {
              dispatch(homeActions.fetchFeaturedPropertiesRequest());
              dispatch(homeActions.fetchBuyPropertiesRequest());
              dispatch(homeActions.fetchFlatsForSaleRequest());
              dispatch(homeActions.fetchReadyToMoveFlatsRequest());
            }}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.refreshText, isTablet && styles.refreshTextTablet]}
            >
              Refresh
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
}

// Styles remain the same as in your original code...
const styles = StyleSheet.create({
  // ... (keep all your existing styles)
  container: {
    paddingBottom: verticalScale(20),
  },
  containerTablet: {
    paddingBottom: verticalScale(30),
  },
  headerContainer: {
    padding: moderateScale(20),
  },
  headerContainerTablet: {
    padding: moderateScale(30),
  },
  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  greeting: {
    fontSize: moderateScale(14),
    color: '#666',
    marginBottom: verticalScale(4),
  },
  greetingTablet: {
    fontSize: moderateScale(18),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
    color: '#243B8E',
  },
  titleTablet: {
    fontSize: moderateScale(32),
  },
  notificationBtn: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBtnTablet: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(24),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchBarTablet: {
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: verticalScale(32),
  },
  searchText: {
    marginLeft: moderateScale(8),
    color: '#999',
    fontSize: moderateScale(14),
  },
  searchTextTablet: {
    fontSize: moderateScale(18),
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    padding: moderateScale(20),
    marginBottom: verticalScale(24),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  statsContainerTablet: {
    padding: moderateScale(30),
    borderRadius: moderateScale(24),
    marginBottom: verticalScale(32),
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: moderateScale(18),
    fontWeight: 'bold',
    color: '#243B8E',
    marginTop: verticalScale(4),
  },
  statNumberTablet: {
    fontSize: moderateScale(24),
  },
  statLabel: {
    fontSize: moderateScale(11),
    color: '#666',
    marginTop: verticalScale(2),
  },
  statLabelTablet: {
    fontSize: moderateScale(14),
  },
  categoriesSection: {
    marginBottom: verticalScale(16),
  },
  section: {
    marginBottom: verticalScale(24),
  },
  sectionTablet: {
    marginBottom: verticalScale(32),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  sectionHeaderTablet: {
    marginBottom: verticalScale(24),
  },
  sectionHeaderPadding: {
    paddingHorizontal: moderateScale(20),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
  },
  sectionTitleTablet: {
    fontSize: moderateScale(24),
  },
  sectionSubtitle: {
    fontSize: moderateScale(12),
    color: '#999',
    marginTop: verticalScale(2),
  },
  sectionSubtitleTablet: {
    fontSize: moderateScale(16),
  },
  seeAllText: {
    fontSize: moderateScale(14),
    color: '#F96A38',
    fontWeight: '500',
  },
  seeAllTextTablet: {
    fontSize: moderateScale(18),
  },
  categoriesList: {
    paddingRight: moderateScale(20),
    paddingLeft: moderateScale(20),
  },
  categoriesListTablet: {
    paddingRight: moderateScale(30),
    paddingLeft: moderateScale(30),
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: moderateScale(16),
    width: moderateScale(80),
  },
  categoryCardTablet: {
    marginRight: moderateScale(24),
    width: moderateScale(120),
  },
  categoryIcon: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  categoryIconTablet: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    marginBottom: verticalScale(12),
  },
  categoryLabel: {
    fontSize: moderateScale(12),
    color: '#666',
    textAlign: 'center',
  },
  categoryLabelTablet: {
    fontSize: moderateScale(16),
  },
  horizontalList: {
    paddingRight: moderateScale(20),
  },
  horizontalListTablet: {
    paddingRight: moderateScale(30),
  },
  listPadding: {
    paddingLeft: moderateScale(20),
  },
  horizontalCard: {
    marginRight: moderateScale(16),
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  horizontalCardTablet: {
    marginRight: moderateScale(24),
    borderRadius: moderateScale(24),
  },
  horizontalCardImage: {
    width: '100%',
    height: verticalScale(160),
  },
  horizontalCardImageTablet: {
    height: verticalScale(220),
  },
  horizontalCardOverlay: {
    position: 'absolute',
    top: moderateScale(10),
    left: moderateScale(10),
    right: moderateScale(10),
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  badge: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(8),
  },
  badgeText: {
    color: '#fff',
    fontSize: moderateScale(10),
    fontWeight: '600',
  },
  horizontalCardInfo: {
    padding: moderateScale(12),
  },
  horizontalCardTitle: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(4),
  },
  horizontalCardPrice: {
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    marginBottom: verticalScale(4),
  },
  horizontalCardLocation: {
    fontSize: moderateScale(11),
    color: '#666',
    marginLeft: moderateScale(4),
  },
  propertyFeatures: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginTop: verticalScale(8),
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
  featuredSection: {
    marginBottom: verticalScale(16),
  },
  featuredSectionTablet: {
    marginBottom: verticalScale(24),
  },
  propertyCard: {
    backgroundColor: '#fff',
    marginHorizontal: moderateScale(20),
    marginBottom: verticalScale(16),
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  propertyCardTablet: {
    marginHorizontal: moderateScale(30),
    marginBottom: verticalScale(24),
    borderRadius: moderateScale(24),
  },
  propertyImage: {
    width: '100%',
    height: verticalScale(180),
  },
  propertyImageTablet: {
    height: verticalScale(250),
  },
  propertyOverlay: {
    position: 'absolute',
    top: moderateScale(12),
    left: moderateScale(12),
  },
  propertyTypeBadge: {
    backgroundColor: '#F96A38',
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  propertyTypeText: {
    color: '#fff',
    fontSize: moderateScale(10),
    fontWeight: '600',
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
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: verticalScale(4),
  },
  propertyPrice: {
    fontSize: moderateScale(18),
    fontWeight: 'bold',
    color: '#243B8E',
  },
  perMonth: {
    fontSize: moderateScale(12),
    color: '#666',
    marginLeft: moderateScale(2),
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  propertyLocation: {
    fontSize: moderateScale(12),
    color: '#666',
    marginLeft: moderateScale(4),
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(40),
  },
  emptyHorizontal: {
    width: moderateScale(200),
    height: verticalScale(200),
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyHorizontalMargin: {
    marginLeft: moderateScale(20),
  },
  emptyText: {
    fontSize: moderateScale(16),
    color: '#999',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(16),
  },
  emptyTextTablet: {
    fontSize: moderateScale(20),
  },
  refreshButton: {
    paddingHorizontal: moderateScale(20),
    paddingVertical: verticalScale(10),
    backgroundColor: '#243B8E',
    borderRadius: moderateScale(8),
  },
  refreshButtonTablet: {
    paddingHorizontal: moderateScale(30),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
  },
  refreshText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  refreshTextTablet: {
    fontSize: moderateScale(18),
  },
  // Why Choose Us Styles
  whyChooseSection: {
    paddingVertical: verticalScale(30),
    backgroundColor: '#fff',
    marginBottom: verticalScale(20),
  },
  whyChooseSectionTablet: {
    paddingVertical: verticalScale(40),
    marginBottom: verticalScale(30),
  },
  whyChooseHeader: {
    paddingHorizontal: moderateScale(20),
    marginBottom: verticalScale(25),
  },
  whyChooseMainTitle: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: verticalScale(8),
    textAlign: 'center',
  },
  whyChooseMainTitleTablet: {
    fontSize: moderateScale(32),
  },
  whyChooseMainSubtitle: {
    fontSize: moderateScale(14),
    color: '#666',
    textAlign: 'center',
    lineHeight: moderateScale(20),
  },
  whyChooseMainSubtitleTablet: {
    fontSize: moderateScale(18),
    lineHeight: moderateScale(26),
  },
  whyChooseCardsContainer: {
    paddingHorizontal: moderateScale(20),
    gap: verticalScale(16),
    marginBottom: verticalScale(30),
  },
  whyChooseCard: {
    borderRadius: moderateScale(16),
    padding: moderateScale(20),
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  whyChooseCardTablet: {
    padding: moderateScale(30),
    borderRadius: moderateScale(24),
  },
  whyChooseIconContainer: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  whyChooseTitle: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#333',
    marginBottom: verticalScale(8),
  },
  whyChooseTitleTablet: {
    fontSize: moderateScale(22),
  },
  whyChooseDescription: {
    fontSize: moderateScale(14),
    color: '#666',
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(12),
  },
  whyChooseDescriptionTablet: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
  },
  whyChooseAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: verticalScale(4),
    opacity: 0.3,
  },
  whyChooseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    paddingTop: verticalScale(20),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  whyChooseStat: {
    alignItems: 'center',
    flex: 1,
  },
  whyChooseStatNumber: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: '#243B8E',
    marginBottom: verticalScale(4),
  },
  whyChooseStatNumberTablet: {
    fontSize: moderateScale(28),
  },
  whyChooseStatLabel: {
    fontSize: moderateScale(12),
    color: '#666',
    textAlign: 'center',
  },
  whyChooseStatLabelTablet: {
    fontSize: moderateScale(14),
  },
  whyChooseStatDivider: {
    width: 1,
    height: verticalScale(30),
    backgroundColor: '#e0e0e0',
  },
});
