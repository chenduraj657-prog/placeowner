import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,
  ActivityIndicator,
  Modal,
  Linking,
  Alert,
  StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { propertyDetailActions } from '../../../Container/PropertyDetail/PropertyDetail-slice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive utilities
const guidelineBaseWidth = 375;
const scale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;
const verticalScale = size => (SCREEN_WIDTH / guidelineBaseWidth) * size;

const PropertyDetail = ({ route, navigation }) => {
  const { property } = route.params;
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const dispatch = useDispatch();
  const scrollViewRef = useRef(null);
  const insets = useSafeAreaInsets();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [showFullImage, setShowFullImage] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [fullImageIndex, setFullImageIndex] = useState(0);

  const { ownerDetails, loading, error } = useSelector(state => state.PropertyDetail);

  useEffect(() => {
    console.log('Property data:', property); // Debug log
    console.log('User ID:', property?.user_id); // Debug log
    
    // Fetch owner details when component mounts
    if (property?.user_id) {
      dispatch(propertyDetailActions.fetchOwnerDetailsRequest({ ownerId: property.user_id }));
    }

    // Cleanup on unmount
    return () => {
      dispatch(propertyDetailActions.clearPropertyDetails());
    };
  }, [property?.user_id]);

  // Log when ownerDetails changes
  useEffect(() => {
    console.log('Owner details updated:', ownerDetails);
  }, [ownerDetails]);

  const formatPrice = (price) => {
    const num = parseInt(price);
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Cr`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lac`;
    } else {
      return `₹${num.toLocaleString()}`;
    }
  };

  const images = property?.images || [
    'https://via.placeholder.com/600x400',
  ];

  const handleContactOwner = () => {
    setShowContactModal(true);
  };

  const handleCall = (phoneNumber) => {
    const phone = phoneNumber || '+91 98765 43210'; // Default if no phone number
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`).catch(() => {
      Alert.alert('Error', 'Could not open phone dialer');
    });
  };

  const handleEmail = (email) => {
    const emailAddress = email || 'owner@email.com'; // Default if no email
    Linking.openURL(`mailto:${emailAddress}`).catch(() => {
      Alert.alert('Error', 'Could not open email client');
    });
  };

  const handleMessage = () => {
    // Navigate to chat screen with owner details
    navigation.navigate('chat', {
      ownerId: ownerDetails?.id,
      ownerName: ownerDetails?.username,
      propertyId: property?.id,
      propertyTitle: property?.title,
    });
  };

  const handleThumbnailPress = (index) => {
    setSelectedImage(index);
    // Scroll the main gallery to the selected image
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: index * width,
        animated: true,
      });
    }
  };

  const handleFullImagePress = (index) => {
    setFullImageIndex(index);
    setShowFullImage(true);
  };

  const renderImageGallery = () => (
    <View style={styles.imageGalleryContainer}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => {
          const offset = e.nativeEvent.contentOffset.x;
          const index = Math.round(offset / width);
          setSelectedImage(index);
        }}
        scrollEventThrottle={16}
      >
        {images.map((image, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleFullImagePress(index)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: image }}
              style={[styles.galleryImage, { width }]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Image Counter */}
      <View style={styles.imageCounter}>
        <Text style={styles.imageCounterText}>
          {selectedImage + 1}/{images.length}
        </Text>
      </View>

      {/* Thumbnail Preview */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.thumbnailContainer}
        contentContainerStyle={styles.thumbnailContent}
      >
        {images.map((image, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleThumbnailPress(index)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.thumbnailWrapper,
                selectedImage === index && styles.thumbnailActive,
              ]}
            >
              <Image
                source={{ uri: image }}
                style={styles.thumbnail}
                resizeMode="cover"
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Favorite Button */}
      <TouchableOpacity style={styles.favoriteButton}>
        <Ionicons name="heart-outline" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Share Button */}
      <TouchableOpacity style={styles.shareButton}>
        <Ionicons name="share-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  const renderFullImageModal = () => (
    <Modal
      visible={showFullImage}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowFullImage(false)}
    >
      <View style={styles.modalContainer}>
        <TouchableOpacity
          style={styles.modalClose}
          onPress={() => setShowFullImage(false)}
        >
          <Ionicons name="close" size={30} color="#fff" />
        </TouchableOpacity>
        
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.modalScroll}
          onScroll={(e) => {
            const offset = e.nativeEvent.contentOffset.x;
            const index = Math.round(offset / width);
            setFullImageIndex(index);
          }}
          scrollEventThrottle={16}
        >
          {images.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={[styles.modalImage, { width }]}
              resizeMode="contain"
            />
          ))}
        </ScrollView>

        {/* Fullscreen Image Counter */}
        <View style={styles.fullscreenCounter}>
          <Text style={styles.fullscreenCounterText}>
            {fullImageIndex + 1}/{images.length}
          </Text>
        </View>
      </View>
    </Modal>
  );

  const renderContactModal = () => (
    <Modal
      visible={showContactModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowContactModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.contactModal}>
          <View style={styles.contactModalHeader}>
            <Text style={styles.contactModalTitle}>Contact Owner</Text>
            <TouchableOpacity onPress={() => setShowContactModal(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {loading.owner ? (
            <ActivityIndicator size="large" color="#243B8E" style={styles.modalLoader} />
          ) : error.owner ? (
            <View style={styles.modalError}>
              <Ionicons name="alert-circle-outline" size={48} color="#F96A38" />
              <Text style={styles.modalErrorText}>{error.owner}</Text>
              <TouchableOpacity
                style={styles.modalLoginButton}
                onPress={() => {
                  setShowContactModal(false);
                  navigation.navigate('Login');
                }}
              >
                <Text style={styles.modalLoginButtonText}>Login to View</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.ownerInfo}>
              {/* Owner Avatar with first letter of username */}
              <View style={[styles.ownerAvatar, { backgroundColor: '#243B8E' }]}>
                <Text style={styles.ownerAvatarText}>
                  {ownerDetails?.username ? ownerDetails.username[0].toUpperCase() : 'U'}
                </Text>
              </View>
              
              {/* Owner Name from API */}
              <Text style={styles.ownerName}>
                {ownerDetails?.username || 'Property Owner'}
              </Text>
              
              {/* Owner ID */}
              {ownerDetails?.id && (
                <Text style={styles.ownerId}>ID: #{ownerDetails.id}</Text>
              )}

              {/* Property Title being inquired about */}
              <View style={styles.propertyInquiry}>
                <Text style={styles.inquiryLabel}>Inquiring about:</Text>
                <Text style={styles.inquiryProperty} numberOfLines={1}>
                  {property?.title}
                </Text>
              </View>
              
              {/* Contact Details */}
              <View style={styles.ownerDetailItem}>
                <Ionicons name="call-outline" size={20} color="#243B8E" />
                <Text 
                  style={styles.ownerDetailText}
                  onPress={() => handleCall('+91 98765 43210')}
                >
                  +91 98765 43210
                </Text>
              </View>
              
              <View style={styles.ownerDetailItem}>
                <Ionicons name="mail-outline" size={20} color="#243B8E" />
                <Text 
                  style={styles.ownerDetailText}
                  onPress={() => handleEmail(`${ownerDetails?.username}@email.com`)}
                >
                  {ownerDetails?.username ? `${ownerDetails.username}@email.com` : 'owner@email.com'}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtonsContainer}>
                <TouchableOpacity 
                  style={styles.callButton}
                  onPress={() => handleCall('+91 98765 43210')}
                >
                  <Ionicons name="call" size={20} color="#fff" />
                  <Text style={styles.callButtonText}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.messageButton}
                  onPress={handleMessage}
                >
                  <Ionicons name="chatbubble" size={20} color="#243B8E" />
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </View>

              {/* WhatsApp Option */}
              <TouchableOpacity 
                style={styles.whatsappButton}
                onPress={() => {
                  const phone = '919876543210';
                  const text = `Hi ${ownerDetails?.username || 'Owner'}, I'm interested in your property: ${property?.title}`;
                  Linking.openURL(`whatsapp://send?phone=${phone}&text=${encodeURIComponent(text)}`)
                    .catch(() => {
                      Alert.alert('Error', 'WhatsApp is not installed');
                    });
                }}
              >
                <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
                <Text style={styles.whatsappButtonText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Custom Header with Back Button */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {property?.title || 'Property Details'}
        </Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Image Gallery */}
        {renderImageGallery()}

        {/* Property Info */}
        <View style={styles.infoContainer}>
          {/* Price and Title */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>
              {formatPrice(property?.base_price)}
              {property?.listing_type === 'rent' && 
                <Text style={styles.perMonth}>/month</Text>
              }
            </Text>
            <View style={styles.propertyTypeBadge}>
              <Text style={styles.propertyTypeText}>
                {property?.listing_type?.toUpperCase()}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{property?.title}</Text>

          {/* Location */}
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={20} color="#666" />
            <Text style={styles.location}>
              {property?.city || 'Bengaluru'}, {property?.state || 'Karnataka'}
            </Text>
          </View>

          {/* Owner Info Summary */}
          {ownerDetails?.username && !loading.owner && !error.owner && (
            <TouchableOpacity 
              style={styles.ownerSummary}
              onPress={handleContactOwner}
            >
              <View style={styles.ownerSummaryLeft}>
                <View style={styles.ownerSummaryAvatar}>
                  <Text style={styles.ownerSummaryAvatarText}>
                    {ownerDetails.username[0].toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.ownerSummaryLabel}>Posted by</Text>
                  <Text style={styles.ownerSummaryName}>{ownerDetails.username}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#243B8E" />
            </TouchableOpacity>
          )}

          {/* Key Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Ionicons name="bed-outline" size={24} color="#243B8E" />
              <Text style={styles.featureValue}>3</Text>
              <Text style={styles.featureLabel}>BHK</Text>
            </View>
            <View style={styles.featureDivider} />
            <View style={styles.featureItem}>
              <Ionicons name="resize-outline" size={24} color="#243B8E" />
              <Text style={styles.featureValue}>1500</Text>
              <Text style={styles.featureLabel}>sq.ft</Text>
            </View>
            <View style={styles.featureDivider} />
            <View style={styles.featureItem}>
              <Ionicons name="calendar-outline" size={24} color="#243B8E" />
              <Text style={styles.featureValue}>2020</Text>
              <Text style={styles.featureLabel}>Built</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              This beautiful property offers modern amenities and a prime location. 
              Features include spacious rooms, modular kitchen, and premium finishes.
              Close to schools, hospitals, and shopping centers.
            </Text>
          </View>

          {/* Amenities */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesGrid}>
              {['Parking', 'Security', 'Power Backup', 'Lift', 'Gym', 'Swimming Pool'].map((amenity, index) => (
                <View key={index} style={styles.amenityItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Nearby Places */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nearby Places</Text>
            <View style={styles.nearbyContainer}>
              <View style={styles.nearbyItem}>
                <Ionicons name="school-outline" size={20} color="#243B8E" />
                <Text style={styles.nearbyText}>School (0.5 km)</Text>
              </View>
              <View style={styles.nearbyItem}>
                <Ionicons name="medkit-outline" size={20} color="#243B8E" />
                <Text style={styles.nearbyText}>Hospital (1 km)</Text>
              </View>
              <View style={styles.nearbyItem}>
                <Ionicons name="cart-outline" size={20} color="#243B8E" />
                <Text style={styles.nearbyText}>Mall (2 km)</Text>
              </View>
              <View style={styles.nearbyItem}>
                <Ionicons name="bus-outline" size={20} color="#243B8E" />
                <Text style={styles.nearbyText}>Metro (0.8 km)</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.chatButton} onPress={handleMessage}>
          <Ionicons name="chatbubble-outline" size={24} color="#243B8E" />
          <Text style={styles.chatButtonText}>Chat</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.contactButton}
          onPress={handleContactOwner}
        >
          <Text style={styles.contactButtonText}>Contact Owner</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      {renderFullImageModal()}
      {renderContactModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    paddingBottom: verticalScale(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  backButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  headerRight: {
    width: moderateScale(40),
  },
  scrollContent: {
    paddingBottom: verticalScale(80), // Add padding to account for bottom bar
  },
  imageGalleryContainer: {
    position: 'relative',
  },
  galleryImage: {
    height: verticalScale(300),
  },
  imageCounter: {
    position: 'absolute',
    top: moderateScale(40),
    right: moderateScale(20),
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(16),
  },
  imageCounterText: {
    color: '#fff',
    fontSize: moderateScale(12),
  },
  thumbnailContainer: {
    position: 'absolute',
    bottom: moderateScale(10),
    left: 0,
    right: 0,
  },
  thumbnailContent: {
    paddingHorizontal: moderateScale(20),
  },
  thumbnailWrapper: {
    width: moderateScale(60),
    height: moderateScale(60),
    marginRight: moderateScale(8),
    borderRadius: moderateScale(8),
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: '#F96A38',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: moderateScale(40),
    left: moderateScale(20),
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    position: 'absolute',
    top: moderateScale(40),
    left: moderateScale(74),
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    padding: moderateScale(20),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  price: {
    fontSize: moderateScale(28),
    fontWeight: 'bold',
    color: '#243B8E',
  },
  perMonth: {
    fontSize: moderateScale(16),
    color: '#666',
    fontWeight: 'normal',
  },
  propertyTypeBadge: {
    backgroundColor: '#F96A38',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  propertyTypeText: {
    color: '#fff',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(8),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  location: {
    fontSize: moderateScale(14),
    color: '#666',
    marginLeft: moderateScale(6),
  },
  ownerSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(20),
  },
  ownerSummaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ownerSummaryAvatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: '#243B8E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  ownerSummaryAvatarText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  ownerSummaryLabel: {
    fontSize: moderateScale(12),
    color: '#666',
  },
  ownerSummaryName: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#333',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f8f8f8',
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginBottom: verticalScale(24),
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureValue: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
    marginTop: verticalScale(4),
  },
  featureLabel: {
    fontSize: moderateScale(12),
    color: '#666',
  },
  featureDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#ddd',
  },
  section: {
    marginBottom: verticalScale(24),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(12),
  },
  description: {
    fontSize: moderateScale(14),
    color: '#666',
    lineHeight: moderateScale(20),
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -moderateScale(8),
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingHorizontal: moderateScale(8),
    marginBottom: verticalScale(12),
  },
  amenityText: {
    fontSize: moderateScale(14),
    color: '#666',
    marginLeft: moderateScale(8),
  },
  nearbyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  nearbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: verticalScale(12),
  },
  nearbyText: {
    fontSize: moderateScale(14),
    color: '#666',
    marginLeft: moderateScale(8),
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: moderateScale(16),
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 8,
  },
  chatButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(12),
    marginRight: moderateScale(12),
    borderWidth: 1,
    borderColor: '#243B8E',
    borderRadius: moderateScale(8),
  },
  chatButtonText: {
    fontSize: moderateScale(14),
    color: '#243B8E',
    fontWeight: '500',
    marginLeft: moderateScale(6),
  },
  contactButton: {
    flex: 2,
    backgroundColor: '#243B8E',
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    alignItems: 'center',
  },
  contactButtonText: {
    fontSize: moderateScale(16),
    color: '#fff',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: moderateScale(40),
    right: moderateScale(20),
    zIndex: 10,
  },
  modalScroll: {
    flex: 1,
  },
  modalImage: {
    height: '100%',
  },
  fullscreenCounter: {
    position: 'absolute',
    bottom: moderateScale(40),
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(16),
  },
  fullscreenCounterText: {
    color: '#fff',
    fontSize: moderateScale(12),
  },
  contactModal: {
    backgroundColor: '#fff',
    margin: moderateScale(20),
    borderRadius: moderateScale(16),
    overflow: 'hidden',
  },
  contactModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  contactModalTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
  },
  modalLoader: {
    padding: moderateScale(40),
  },
  modalError: {
    alignItems: 'center',
    padding: moderateScale(40),
  },
  modalErrorText: {
    fontSize: moderateScale(14),
    color: '#666',
    textAlign: 'center',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(20),
  },
  modalLoginButton: {
    backgroundColor: '#243B8E',
    paddingHorizontal: moderateScale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  modalLoginButtonText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  ownerInfo: {
    padding: moderateScale(20),
    alignItems: 'center',
  },
  ownerAvatar: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  ownerAvatarText: {
    color: '#fff',
    fontSize: moderateScale(32),
    fontWeight: '600',
  },
  ownerName: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(4),
  },
  ownerId: {
    fontSize: moderateScale(12),
    color: '#999',
    marginBottom: verticalScale(16),
  },
  propertyInquiry: {
    backgroundColor: '#f8f8f8',
    padding: moderateScale(12),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(16),
    alignSelf: 'stretch',
  },
  inquiryLabel: {
    fontSize: moderateScale(12),
    color: '#666',
    marginBottom: verticalScale(4),
  },
  inquiryProperty: {
    fontSize: moderateScale(14),
    fontWeight: '500',
    color: '#243B8E',
  },
  ownerDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(12),
    alignSelf: 'stretch',
    paddingHorizontal: moderateScale(20),
  },
  ownerDetailText: {
    fontSize: moderateScale(14),
    color: '#243B8E',
    marginLeft: moderateScale(12),
    textDecorationLine: 'underline',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(16),
    alignSelf: 'stretch',
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    marginRight: moderateScale(8),
  },
  callButtonText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginLeft: moderateScale(8),
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: '#243B8E',
  },
  messageButtonText: {
    color: '#243B8E',
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginLeft: moderateScale(8),
  },
  whatsappButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(12),
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: '#25D366',
  },
  whatsappButtonText: {
    color: '#25D366',
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginLeft: moderateScale(8),
  },
});

export default PropertyDetail;