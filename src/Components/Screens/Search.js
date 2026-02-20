// src/screens/Search.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const formatPrice = v => {
  if (!v && v !== 0) return '';
  // simple formatter: 1000000 => "10 Lac", 50000000 => "5 Cr"
  const num = Number(v);
  if (Number.isNaN(num)) return String(v);
  if (num >= 10000000) {
    return `₹ ${num / 10000000} Cr`;
  }
  if (num >= 100000) {
    return `₹ ${num / 100000} Lac`;
  }
  return `₹ ${num}`;
};

const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4 BHK'];

const Search = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const filters = route.params?.filters || {};
  const properties = route.params?.properties || {};

  const places = filters.place || [];
  const minPriceLabel = formatPrice(filters.minPrice) || 'Any';
  const maxPriceLabel = formatPrice(filters.maxPrice) || 'Any';
  const selectedBhk = filters.bhk;

  return (
    <View style={styles.screen}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerLeft}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filters</Text>
        <TouchableOpacity>
          <Text style={styles.headerReset}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* TYPE TABS (Buy/Rent/Projects/Commercial) */}
      <View style={styles.typeTabs}>
        {['Buy', 'Rent', 'Projects', 'Commercial'].map((t, index) => {
          const isActive = index === 0; // default Buy
          return (
            <TouchableOpacity
              key={t}
              style={[styles.typeTab, isActive && styles.typeTabActive]}
            >
              <Text
                style={[
                  styles.typeTabText,
                  isActive && styles.typeTabTextActive,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* CONTENT */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* LOCATION BLOCK */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>City/Localities/Projects</Text>
            <TouchableOpacity>
              <Text style={styles.cardEdit}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.chipRow}>
            {places.map(p => (
              <View key={p} style={[styles.chip, styles.chipSelected]}>
                <Text style={[styles.chipText, styles.chipTextSelected]}>
                  {p}
                </Text>
              </View>
            ))}

            <View style={styles.chip}>
              <Text style={styles.chipText}>+ Add Locality</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.locationRow}>
            <Ionicons name="locate-outline" size={18} color="#e53935" />
            <Text style={styles.locationText}>Use my Current Location</Text>
          </TouchableOpacity>
        </View>

        {/* BUDGET */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Budget Range</Text>
          <View style={styles.rangeRow}>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>{minPriceLabel}</Text>
            </TouchableOpacity>
            <Text style={styles.toText}>to</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>{maxPriceLabel}</Text>
            </TouchableOpacity>
          </View>

          {/* fake slider bar just for UI – hook up later if needed */}
          <View style={styles.sliderTrack}>
            <View style={styles.sliderThumb} />
            <View style={[styles.sliderThumb, { right: 0, left: undefined }]} />
          </View>
        </View>

        {/* PROPERTY TYPE */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Property Type</Text>
          <View style={styles.propertyRow}>
            <View style={[styles.propertyChip, styles.propertyChipSelected]}>
              <Text style={styles.propertyLabel}>Flat</Text>
            </View>
            <View style={[styles.propertyChip, styles.propertyChipSelected]}>
              <Text style={styles.propertyLabel}>House/Villa</Text>
            </View>
            <View style={styles.propertyChip}>
              <Text style={styles.propertyLabel}>Plot</Text>
            </View>
            <View style={styles.propertyChip}>
              <Text style={styles.propertyLabel}>Office</Text>
            </View>
          </View>
        </View>

        {/* BHK */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>No. of Bedrooms</Text>
          <View style={styles.chipRow}>
            {bhkOptions.map(b => {
              const isSel =
                selectedBhk &&
                String(selectedBhk).replace(/\s/g, '').toLowerCase() ===
                  b.replace(/\s/g, '').toLowerCase();
              return (
                <View
                  key={b}
                  style={[styles.chip, isSel && styles.chipSelectedSoft]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSel && styles.chipTextSelectedSoft,
                    ]}
                  >
                    {b}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* POSSESSION STATUS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Possession Status</Text>
          <View style={styles.chipRow}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>+ Under Construction</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>+ Ready to Move</Text>
            </View>
          </View>
        </View>

        {/* ADVANCE FILTERS */}
        <View style={styles.card}>
          <View style={styles.advanceHeader}>
            <View>
              <Text style={styles.cardTitle}>Advance Filters</Text>
              <Text style={styles.advanceSub}>
                Posted by, Sale Type, Furnishing Status
              </Text>
            </View>
            <Text style={styles.advanceMore}>More ▾</Text>
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.bottomBtn} onPress={()=>{navigation.navigate('sales',{
          properties: properties,
        })}}>
          <Text style={styles.bottomBtnText}>View Properties</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F9FC', // background
  },

  header: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#243B8E', // primary
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    padding: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },
  headerReset: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  typeTabs: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#243B8E', // primary
  },
  typeTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  typeTabActive: {
    backgroundColor: '#FFFFFF',
  },
  typeTabText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  typeTabTextActive: {
    color: '#243B8E',
    fontWeight: '700',
  },

  body: {
    flex: 1,
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderColor: '#DDE2E9',
    borderWidth: 1,
  },

  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#243B8E', // primary
  },
  cardEdit: {
    color: '#F96A38', // CTA
    fontSize: 13,
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  chip: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDE2E9', // secondary
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  chipSelected: {
    backgroundColor: '#E6F2FF', // light primary tint
    borderColor: '#243B8E',
  },
  chipSelectedSoft: {
    backgroundColor: '#FFE8DF', // light CTA tint
    borderColor: '#F96A38',
  },
  chipText: {
    fontSize: 13,
    color: '#243B8E', // primary
  },
  chipTextSelected: {
    color: '#243B8E',
    fontWeight: '600',
  },
  chipTextSelectedSoft: {
    color: '#F96A38',
    fontWeight: '600',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  locationText: {
    marginLeft: 6,
    color: '#F96A38', // CTA
    fontWeight: '600',
    fontSize: 13,
  },

  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  dropdown: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
  },
  dropdownText: {
    fontSize: 14,
    color: '#243B8E',
  },
  toText: {
    marginHorizontal: 8,
    color: '#6B7280',
  },

  sliderTrack: {
    height: 4,
    backgroundColor: '#DDE2E9',
    borderRadius: 2,
    marginTop: 14,
    position: 'relative',
  },
  sliderThumb: {
    position: 'absolute',
    top: -6,
    left: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#243B8E',
    backgroundColor: '#FFFFFF',
  },

  propertyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  propertyChip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    marginRight: 8,
    marginBottom: 8,
  },
  propertyChipSelected: {
    backgroundColor: '#E6F2FF',
    borderColor: '#243B8E',
  },
  propertyLabel: {
    fontSize: 13,
    color: '#243B8E',
  },

  advanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  advanceSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  advanceMore: {
    fontSize: 13,
    color: '#F96A38',
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DDE2E9',
  },
  bottomBtn: {
    backgroundColor: '#F96A38', // CTA
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  bottomBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
