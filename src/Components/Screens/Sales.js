// src/screens/Sales.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const PRIMARY = '#243B8E';
const CTA = '#F96A38';
const BORDER = '#DDE2E9';
const GRAY = '#6B7280';
const BG = '#F7F9FC';

const formatPriceShort = v => {
  if (!v && v !== 0) return '';
  const num = Number(v);
  if (Number.isNaN(num)) return String(v);
  if (num >= 10000000) return `₹ ${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹ ${(num / 100000).toFixed(2)} Lac`;
  return `₹ ${num}`;
};

// fallback demo data if nothing passed
const SAMPLE_PROPERTIES = [
  {
    id: '1',
    title: 'Achal Simhachalum',
    price: 25600000,
    bhk: '4 BHK',
    propertyType: 'Villa',
    sizeSqft: 2850,
    locality: 'Maragondanahalli',
    city: 'Bangalore',
    possessionText: "Possession by Dec '26",
    imagesCount: 7,
    imageUrl: null,
  },
  {
    id: '2',
    title: 'Hydenden Clifton',
    price: 12300000,
    bhk: '3 BHK',
    propertyType: 'Flat',
    sizeSqft: 1647,
    locality: 'Sadahalli',
    city: 'Bangalore',
    possessionText: 'Possession in Apr 2028',
    imagesCount: 3,
    imageUrl: null,
  },
];

const Sales = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const incoming = route.params?.properties;
  const properties =
    Array.isArray(incoming) && incoming.length > 0
      ? incoming
      : SAMPLE_PROPERTIES;

  const totalCount = route.params?.totalCount ?? properties.length ?? 0;

  const renderPropertyCard = (item, index) => {
    const priceLabel =
      item.priceLabel ||
      item.displayPrice ||
      formatPriceShort(item.price || item.minPrice);
    const bhkLabel = item.bhk || item.bhkText || '';
    const typeLabel = item.propertyType || item.type || '';
    const sizeLabel =
      item.sizeSqft || item.areaSqft || item.area || item.size
        ? `${item.sizeSqft || item.areaSqft || item.area || item.size} sqft`
        : '';
    const topLine = [
      priceLabel,
      bhkLabel && `${bhkLabel} ${typeLabel}`.trim(),
      sizeLabel,
    ]
      .filter(Boolean)
      .join('  |  ');

    const title = item.title || item.name || 'Property';
    const locality = item.locality || item.area || '';
    const city = item.city || item.location || '';
    const possession =
      item.possessionText || item.possessionDate || item.possession || '';

    const imagesCount = item.imagesCount || item.photosCount || 0;
    const imageUrl = item.imageUrl || item.mainImage || item.photoUrl || null;

    return (
      <View key={item.id || `${index}`} style={styles.card}>
        {/* IMAGE */}
        <View style={styles.imageWrapper}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialCommunityIcons
                name="home-city-outline"
                size={36}
                color={GRAY}
              />
              <Text style={styles.imagePlaceholderText}>No Image</Text>
            </View>
          )}

          {imagesCount > 0 && (
            <View style={styles.badgePhotos}>
              <Ionicons name="images-outline" size={12} color="#FFFFFF" />
              <Text style={styles.badgePhotosText}>{imagesCount}+</Text>
            </View>
          )}

          <TouchableOpacity style={styles.shareIcon}>
            <Ionicons name="share-social-outline" size={18} color="#666" />
          </TouchableOpacity>
        </View>

        {/* CONTENT */}
        <View style={styles.cardBody}>
          <Text style={styles.priceLine}>{topLine}</Text>

          <Text style={styles.title}>{title}</Text>

          {(locality || city) && (
            <Text style={styles.location}>
              {[locality, city].filter(Boolean).join(', ')}
            </Text>
          )}

          {possession ? (
            <View style={styles.possessionRow}>
              <Text style={styles.dot}>•</Text>
              <Text style={styles.possessionText}>{possession}</Text>
            </View>
          ) : null}
        </View>

        {/* ACTION BUTTONS */}
        <View style={styles.cardFooter}>
          <TouchableOpacity style={styles.favoriteCircle}>
            <Ionicons name="heart-outline" size={20} color={PRIMARY} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Request CallBack</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Get a Quote</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeftRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Sale</Text>
            <Text style={styles.headerSub}>{totalCount} Properties</Text>
          </View>
        </View>

        <TouchableOpacity>
          <Ionicons name="heart-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* FILTER CHIPS + BANNER + LIST */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        {/* Filter chips row */}
        <View style={styles.chipsRow}>
          <TouchableOpacity style={styles.filterChip}>
            <Ionicons name="options-outline" size={14} color={PRIMARY} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterChip}>
            <Ionicons name="navigate-outline" size={14} color={PRIMARY} />
            <Text style={styles.filterChipText}>Near Me</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterChip}>
            <Ionicons name="flash-outline" size={14} color={PRIMARY} />
            <Text style={styles.filterChipText}>New Projects</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, styles.filterChipFilled]}
          >
            <Text style={[styles.filterChipText, styles.filterChipTextFilled]}>
              10 L - 5 Cr
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info banner */}
        <View style={styles.banner}>
          <Ionicons name="location-outline" size={18} color={PRIMARY} />
          <Text style={styles.bannerText}>
            Add localities for more relevant results
          </Text>
          <Ionicons name="chevron-forward" size={18} color={PRIMARY} />
        </View>

        {/* Property cards */}
        <View style={styles.cardsContainer}>
          {properties.map(renderPropertyCard)}
        </View>
      </ScrollView>
    </View>
  );
};

export default Sales;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: PRIMARY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 10,
    padding: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSub: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.85,
  },

  body: {
    flex: 1,
  },

  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  filterChipFilled: {
    backgroundColor: '#E6F2FF',
    borderColor: PRIMARY,
  },
  filterChipText: {
    marginLeft: 4,
    fontSize: 12,
    color: PRIMARY,
  },
  filterChipTextFilled: {
    fontWeight: '600',
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7FF',
    marginHorizontal: 12,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  bannerText: {
    flex: 1,
    marginHorizontal: 8,
    color: PRIMARY,
    fontSize: 13,
    fontWeight: '500',
  },

  cardsContainer: {
    marginTop: 10,
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: BORDER,
  },

  imageWrapper: {
    height: 180,
    backgroundColor: '#F3F4F6',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderText: {
    marginTop: 4,
    fontSize: 11,
    color: GRAY,
  },

  badgePhotos: {
    position: 'absolute',
    left: 10,
    top: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgePhotosText: {
    color: '#FFFFFF',
    fontSize: 11,
    marginLeft: 4,
  },

  shareIcon: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 14,
    padding: 4,
  },

  cardBody: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  priceLine: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000000',
  },
  title: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },
  location: {
    marginTop: 4,
    fontSize: 13,
    color: GRAY,
  },
  possessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    fontSize: 14,
    color: GRAY,
    marginRight: 4,
  },
  possessionText: {
    fontSize: 12,
    color: GRAY,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    backgroundColor: '#FFFFFF',
  },
  favoriteCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  secondaryBtn: {
    flex: 1,
    height: 38,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: CTA,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  secondaryBtnText: {
    fontSize: 13,
    color: CTA,
    fontWeight: '600',
  },
  primaryBtn: {
    flex: 1,
    height: 38,
    borderRadius: 24,
    backgroundColor: CTA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
