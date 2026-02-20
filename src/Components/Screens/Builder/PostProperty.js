// PostPropertyFlow.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  Pressable,
  Platform,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import axiosInstance from '../../../utils/AxiosConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STEPS = [
  'intro',
  'package',
  'postFor', // sell / rent / pg
  'propertyCategory', // residential/commercial
  'propertySubtype', // list grid e.g Office space, Shop...
  'location',
  'details',
  'price',
  'photos',
  'review',
  'success',
];

const SAMPLE_PACKAGES = [
  '1 Standard Make Me Sale Listing, Expiring on 13 Dec, 2025',
  'Premium - 5 Listings - Expires 1 Jan 2026',
];

const COMMERCIAL_SUBTYPES = [
  'Office Space',
  'Shop',
  'Showroom',
  'Commercial Land',
  'Industrial Land',
  'Industrial Building',
];

const RESIDENTIAL_SUBTYPES = [
  'Multistory Apartment',
  'Builder Floor Apartment',
  'Residential House',
  'Villa',
  'Residential Plot',
  'Penthouse',
];

function formatMoney(raw) {
  if (!raw) return '';
  const digits = raw.toString().replace(/\D/g, '');
  const lastThree = digits.slice(-3);
  const other = digits.slice(0, -3);
  const res =
    other.length > 0
      ? other.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
      : lastThree;
  return res;
}

function numberToWordsIN(n) {
  if (!n) return '';
  const num = Number(n);
  if (isNaN(num)) return '';
  if (num >= 10000000) {
    return `${(num / 10000000).toFixed(2)} Crore`;
  }
  if (num >= 100000) {
    return `${(num / 100000).toFixed(2)} Lac`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(2)} Thousand`;
  }
  return `${num}`;
}

/* ---------- Reusable UI components ---------- */

function HeaderWithProgress({ title, stepIndex, totalSteps, onBack }) {
  const segments = 4;
  const progress = (stepIndex / (totalSteps - 1)) * segments;
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.headerLeft}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
      </TouchableOpacity>
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <View style={{ width: 36 }} />
      <View style={styles.progressContainer}>
        <Text style={styles.smallGray}>
          {title} ({Math.round((stepIndex / (totalSteps - 1)) * 100)}%)
        </Text>
        <View style={styles.segmentRow}>
          {Array.from({ length: segments }).map((_, i) => {
            const filled = progress > i;
            return (
              <View
                key={i}
                style={[
                  styles.segment,
                  filled ? styles.segmentFilled : styles.segmentEmpty,
                ]}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

function InputRow({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  suffix,
}) {
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TextInput
          placeholder={placeholder}
          style={[styles.input, { flex: 1 }]}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
        />
        {suffix ? (
          <Text style={{ color: '#666', marginLeft: 12 }}>{suffix}</Text>
        ) : null}
      </View>
    </View>
  );
}

function OptionTile({ label, selected, onPress, style }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.tile, selected ? styles.tileSelected : {}, style]}
    >
      <Text style={[styles.tileText, selected ? { color: '#b9151b' } : {}]}>
        {label}
      </Text>
      {selected ? (
        <Ionicons name="checkmark" size={14} color="#b9151b" />
      ) : null}
    </TouchableOpacity>
  );
}

function ModalPicker({ visible, title, data, onClose, onSelect }) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={{ fontWeight: '700', fontSize: 16 }}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={data}
            keyExtractor={(i, idx) => i + idx}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <View style={styles.modalRow}>
                  <Text>{item}</Text>
                </View>
              </Pressable>
            )}
            ItemSeparatorComponent={() => (
              <View style={{ height: 1, backgroundColor: '#eee' }} />
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

export default function PostPropertyFlow({ PostRequest }) {
  const navigation = useNavigation();
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [postFor, setPostFor] = useState(''); // Sell / Rent / PG
  const [propertyCategory, setPropertyCategory] = useState(''); // Residential / Commercial
  const [propertySubtype, setPropertySubtype] = useState('');

  const [city, setCity] = useState('');
  const [locality, setLocality] = useState('');
  const [address, setAddress] = useState('');

  const [washrooms, setWashrooms] = useState(''); // user selects
  const [totalFloors, setTotalFloors] = useState('');
  const [floorNumber, setFloorNumber] = useState('');

  const [price, setPrice] = useState('');
  const [basicPrice, setBasicPrice] = useState('');
  const [floorPLC, setFloorPLC] = useState('');
  const [facingPLC, setFacingPLC] = useState('');

  const [openParkingPrice, setOpenParkingPrice] = useState('');
  const [openParkingUnits, setOpenParkingUnits] = useState('');
  const [openParkingFree, setOpenParkingFree] = useState(false);

  const [coveredParkingPrice, setCoveredParkingPrice] = useState('');
  const [coveredParkingUnits, setCoveredParkingUnits] = useState('');
  const [coveredParkingFree, setCoveredParkingFree] = useState(false);

  const [bookingAmount, setBookingAmount] = useState('');
  const [brokerage, setBrokerage] = useState('');

  const [genericModalVisible, setGenericModalVisible] = useState(false);
  const [genericModalList, setGenericModalList] = useState([]);
  const [genericModalTitle, setGenericModalTitle] = useState('');
  const [Pincode, setPincode] = useState('');
  const [State, setState] = useState('');
  const [place, setplace] = useState('');
  const [photosAdded, setPhotosAdded] = useState(false);
  const [propertyId, setPropertyId] = useState(null);
  const [Loading, setLoading] = useState(false);

  const [amenities, setAmenities] = useState({
    rainHarvesting: false,
    reservedParking: false,
    security: false,
    serviceLift: false,
    swimmingPool: false,
    vaastu: false,
    waste: false,
  });

  const AMENITY_LABELS = {
    rainHarvesting: 'Rain Water Harvesting',
    reservedParking: 'Reserved Parking',
    security: 'Security',
    serviceLift: 'Service/Goods Lift',
    swimmingPool: 'Swimming Pool',
    vaastu: 'Vaastu Compliant',
    waste: 'Waste Disposal',
  };

  const [ownershipType, setOwnershipType] = useState('');
  const [specialAbout, setSpecialAbout] = useState('');
  const [nearbyLandmark, setNearbyLandmark] = useState('');

  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRatings, setReviewRatings] = useState({
    overall: 0,
    environment: { neighborhood: 0, roads: 0, safety: 0, cleanliness: 0 },
    commuting: { transport: 0, parking: 0, connectivity: 0, traffic: 0 },
    places: { schools: 0, restaurants: 0, hospital: 0, market: 0 },
  });

  const [userdetails, setuserdetails] = useState([]);
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const stored = await AsyncStorage.getItem('userData');

        if (stored) {
          const parsed = JSON.parse(stored);
          console.log('User Loaded From Storage:', parsed);
          setuserdetails(parsed);
        } else {
          console.log('No userData found');
        }
      } catch (e) {
        console.log('Failed to load user data:', e);
      }
    };

    fetchUserDetails();
  }, []);

  function openGenericModal(list, title = 'Select') {
    setGenericModalList(list);
    setGenericModalTitle(title);
    setGenericModalVisible(true);
  }

  async function submitForStep(stepKey) {
    try {
      // console.log('submitkey--->', stepKey === "price");
      if (stepKey === 'location') {
        const title =
          specialAbout ||
          reviewTitle ||
          (propertySubtype
            ? `${propertySubtype} in ${locality || city}`
            : `Property in ${locality || city}`);
        const description = `This Property Located in ${city} for ${postFor}`;
        // console.log('title--->', description, specialAbout, reviewText);

        //        title, description, property_type, listing_type,
        // price, bedrooms, bathrooms, area_sqft,
        // city, state, country, address, pincode,
        // latitude, longitude, featured
        const payload = {
          title,
          description,
          property_type: propertySubtype || propertyCategory,
          pincode: Pincode,
          city,
          state: State,
          country: 'India',
          featured: '1',
          place: locality,
          listing_type: postFor,
        };

        const res = await axiosInstance.post('createProperty', payload);
        console.log('createProperty response:', res?.data);
        Alert.alert(res?.data?.message);
        const respId = res?.data?.propertyid || res?.data?.insertId;
        if (respId) {
          await AsyncStorage.setItem('propertyid', String(respId));
          setPropertyId(respId);
          console.log('Property created with id (from response):', respId);
        } else {
          const stored = await AsyncStorage.getItem('propertyid');
          if (stored) {
            const parsed = parseInt(stored, 10);
            setPropertyId(parsed);
            console.log('Property id loaded from storage fallback:', parsed);
          } else {
            console.warn(
              'createProperty response did not include property id',
              res?.data,
            );
          }
        }

        setLoading(false);
        return res?.data;
      }
      if (stepKey === 'details') {
        setLoading(true);
        console.log('<< submitForStep START: details >>');
        const stored = await AsyncStorage.getItem('propertyid');
        // console.log('stored---->', stored);

        if (stored) {
          const payload = {
            propertyid: stored,
            pantry: propertySubtype || '',
            washrooms: washrooms || null,
            totalfloors: totalFloors || null,
            floor_no: floorNumber || null,
          };
          // console.log('payload',payload)
          const res = await axiosInstance.post('updateUnitDetails', payload);
          console.log('updateUnitDetails response ->', res?.data);
          if (res?.data?.success) {
            Alert.alert(res?.data?.message);
            console.log(
              'Unit details saved successfully for propertyId:',
              stored,
            );
          } else {
            console.log(
              'updateUnitDetails returned unexpected response:',
              res?.data,
            );
          }
          setLoading(false);
          // console.log('<< submitForStep END: details >>');
          return res?.data;
        }
      }
      if (stepKey === 'price') {
        setLoading(true);
        // console.log('<< submitForStep START: price >>');
        const stored = await AsyncStorage.getItem('propertyid');
        if (stored) {
          const payload = {
            propertyid: stored,
            price: price ? Number(price) : 0,
            basic_price_sqft: basicPrice ? Number(basicPrice) : null,
            floor_plc: floorPLC ? Number(floorPLC) : null,
            facing_plc: facingPLC ? Number(facingPLC) : null,
            open_parking_price: openParkingPrice
              ? Number(openParkingPrice)
              : null,
            // backend expects open_parking_free as number (0/1)
            open_parking_free: openParkingFree ? 1 : 0,
            covered_parking_price: coveredParkingPrice
              ? Number(coveredParkingPrice)
              : null,
            covered_parking_free: coveredParkingFree ? 1 : 0,
            token_amount: bookingAmount,
          };
          // console.log('prize payload---->', payload);
          const res = await axiosInstance.post('updatePricing', payload);
          console.log('updatePricing response ->', res?.data);
          if (res?.data?.success) {
            Alert.alert(res?.data?.message);
            console.log('Pricing saved successfully for propertyId:', stored);
          } else {
            console.warn(
              'updatePricing returned unexpected response:',
              res?.data,
            );
          }

          setLoading(false);
          // console.log('<< submitForStep END: price >>');
          return res?.data;
        }
      }
      if (stepKey === 'review') {
        const stored = await AsyncStorage.getItem('propertyid');
        if (stored) {
          const selectedAmenities = Object.keys(amenities)
            .filter(key => amenities[key] === true)
            .map(key => AMENITY_LABELS[key]);
          const payloadAmenities = {
            propertyid: stored,
            amenities: selectedAmenities || {},
            ownershiptype: ownershipType || '',
            specialproperty: specialAbout || '',
            nearbylandmarks: nearbyLandmark || '',
          };
          console.log('updateAmenities payload ->', payloadAmenities);
          const resAmenities = await axiosInstance.post(
            'updateAmenities',
            payloadAmenities,
          );
          const payloadReview = {
            propertyid: stored,
            rating: reviewRatings?.overall || 0,
            review: reviewText || '',
          };
          // console.log('createPropertyReview payload ->', payloadReview, resAmenities?.data);
          setPropertyId(stored);
          Alert.alert(resAmenities?.data?.message);
          // const resReview = await axiosInstance.post(
          //   'createPropertyReview',
          //   payloadReview,
          // );

          setLoading(false);
          return { amenities: resAmenities?.data };
        }
      }
    } catch (err) {
      setLoading(false);
      console.error(
        `submitForStep ERROR (${stepKey}):`,
        err?.response?.data || err,
      );
      Alert.alert(
        'Error',
        err?.response?.data?.message || err.message || 'Server error',
      );
      throw err;
    }
  }

  async function next() {
    const key = STEPS[stepIndex];
    try {
      // console.log(`\n--- NEXT pressed at step: ${key}`);
      // Submit for this step before moving forward (for certain steps)
      if (['location', 'details', 'price', 'review'].includes(key)) {
        await submitForStep(key);
      }
      // advance
      if (stepIndex < STEPS.length - 1) setStepIndex(s => s + 1);
      else setStepIndex(STEPS.indexOf('success'));
      console.log(`Moved to stepIndex: ${stepIndex + 1}`);
    } catch (err) {
      // submission error handled in submitForStep; stay on current step
      console.log('submission failed; staying on current step', err);
    }
  }
  function back() {
    if (stepIndex > 0) {
      setStepIndex(s => s - 1);
    } else {
      navigation?.goBack?.();
    }
  }

  function renderIntro() {
    return (
      <>
        <Text style={styles.heroTitle}>Sell or Rent{`\n`}your property</Text>
        <Text style={styles.subtitle}>
          We have over 15 Lac buyers and tenants for you!
        </Text>

        <View style={styles.whiteCard}>
          <Text style={{ fontWeight: '700' }}>
            You are posting this property for
          </Text>
          <View
            style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}
          >
            <Text style={{ color: '#999', textDecorationLine: 'line-through' }}>
              ₹5000
            </Text>
            <View style={styles.smallBadge}>
              <Text style={{ color: '#000', fontWeight: '700' }}>FREE!</Text>
            </View>
          </View>
          <View style={{ marginTop: 12 }}>
            <Text>
              ✓ Get Contact Details of upto{' '}
              <Text style={{ fontWeight: '700' }}>5 Responses</Text>
            </Text>
            <Text style={{ marginTop: 6 }}>
              ✓ Access to <Text style={{ fontWeight: '700' }}>15 Lac</Text>{' '}
              Buyers & Tenants
            </Text>
          </View>
        </View>

        <View style={styles.tipStrip}>
          <Text style={{ fontWeight: '700', color: '#1b9a6f' }}>
            Get 10X more Responses by just
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 8 }}
          >
            <View style={styles.tipCard}>
              <Text style={{ fontWeight: '700' }}>
                Uploading Property Photos
              </Text>
              <Text style={{ fontSize: 12 }}>
                85% Buyers prefer Properties with Photos
              </Text>
            </View>
            <View style={styles.tipCard}>
              <Text style={{ fontWeight: '700' }}>Tag Locality</Text>
              <Text style={{ fontSize: 12 }}>
                Precise location gets more views
              </Text>
            </View>
          </ScrollView>
        </View>
      </>
    );
  }

  function renderPackage() {
    return (
      <>
        <Text style={styles.sectionTitle}>
          Select a listing package to post property
        </Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => openGenericModal(SAMPLE_PACKAGES, 'Select Package')}
        >
          <Text style={{ color: selectedPackage ? '#000' : '#999' }}>
            {selectedPackage || 'Select Package'}
          </Text>
          <Ionicons name="chevron-down" size={20} color="#999" />
        </TouchableOpacity>
      </>
    );
  }

  function renderPostFor() {
    const options = ['Sell', 'Rent / Lease', 'PG'];
    return (
      <>
        <Text style={styles.sectionTitle}>
          Hi {userdetails.username},{`\n`}You are posting your property for:
        </Text>
        <View style={{ marginTop: 18 }}>
          {options.map(o => (
            <View key={o}>
              <TouchableOpacity
                style={styles.radioRow}
                onPress={() => setPostFor(o)}
              >
                <Text style={styles.rowText}>{o}</Text>
                <View
                  style={[
                    styles.circle,
                    postFor === o ? styles.circleSelected : {},
                  ]}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </>
    );
  }

  function renderPropertyCategory() {
    return (
      <>
        <Text style={styles.sectionTitle}>What type of property is it?</Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 12,
          }}
        >
          <OptionTile
            label="Residential"
            selected={propertyCategory === 'Residential'}
            onPress={() => {
              setPropertyCategory('Residential');
              setPropertySubtype('');
            }}
            style={{ width: '48%' }}
          />
          <OptionTile
            label="Commercial"
            selected={propertyCategory === 'Commercial'}
            onPress={() => {
              setPropertyCategory('Commercial');
              setPropertySubtype('');
            }}
            style={{ width: '48%' }}
          />
        </View>

        {propertyCategory ? (
          <>
            <Text style={[styles.sectionHeader, { marginTop: 18 }]}>
              Property Type
            </Text>
            <View style={{ marginTop: 8 }}>
              {(propertyCategory === 'Commercial'
                ? COMMERCIAL_SUBTYPES
                : RESIDENTIAL_SUBTYPES
              ).map(p => (
                <TouchableOpacity
                  key={p}
                  style={styles.row}
                  onPress={() => setPropertySubtype(p)}
                >
                  <Text style={styles.rowText}>{p}</Text>
                  <View
                    style={[
                      styles.circle,
                      propertySubtype === p && styles.circleSelected,
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : null}
      </>
    );
  }

  function renderLocation() {
    return (
      <>
        <Text style={styles.sectionTitle}>Where is your property located?</Text>
        <InputRow
          label="Enter State"
          placeholder="Enter State"
          value={State}
          onChangeText={setState}
        />
        <InputRow
          label="Enter City"
          placeholder="Enter City"
          value={city}
          onChangeText={setCity}
        />
        <InputRow
          label="Enter Place"
          placeholder="Enter Place"
          value={locality}
          onChangeText={setLocality}
        />
        <InputRow
          label="Enter Address"
          placeholder="Enter Address"
          value={address}
          onChangeText={setAddress}
        />
        <InputRow
          label="Enter Pincode"
          placeholder="Enter Pincode"
          value={Pincode}
          onChangeText={setPincode}
        />
      </>
    );
  }

  function renderDetails() {
    return (
      <>
        <Text style={styles.sectionTitle}>
          More details to get relevant buyers
        </Text>

        <Text style={[styles.label, { marginTop: 8 }]}>
          Pantry/Cafeteria (optional)
        </Text>
        {/* {['Dry', 'Wet', 'Not Available'].map(o => (
          <View key={o} style={styles.row}>
            <Text style={styles.rowText}>{o}</Text>
            <View style={styles.circle} />
          </View>
        ))} */}
        <View style={{ marginTop: 8 }}>
          {['Dry', 'Wet', 'Not Available'].map(p => (
            <TouchableOpacity
              key={p}
              style={styles.row}
              onPress={() => setPropertySubtype(p)}
            >
              <Text style={styles.rowText}>{p}</Text>
              <View
                style={[
                  styles.circle,
                  propertySubtype === p && styles.circleSelected,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionHeader, { marginTop: 18 }]}>
          Unit Details
        </Text>
        <Text style={{ marginTop: 12 }}>Washrooms</Text>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          {['0', '1', '2', '3', '4', '+4'].map(n => (
            <TouchableOpacity
              key={n}
              onPress={() => setWashrooms(n)}
              style={[
                styles.smallTile,
                washrooms === n ? styles.smallTileSelected : {},
              ]}
            >
              <Text>{n}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionHeader, { marginTop: 18 }]}>
          Floor Details
        </Text>
        <TouchableOpacity
          style={[styles.selector, { marginTop: 10 }]}
          onPress={() =>
            openGenericModal(
              ['Ground', '1', '2', '3', '4', '5+'],
              'Total Number of Floors in Building',
            )
          }
        >
          <Text>
            {totalFloors ? totalFloors : 'Total Number of Floors in Building'}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.selector, { marginTop: 12 }]}
          onPress={() =>
            openGenericModal(
              ['Ground', '1', '2', '3', '4', '5+'],
              'Floor No. of your Property',
            )
          }
        >
          <Text>
            {floorNumber ? floorNumber : 'Floor No. of your Property'}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#999" />
        </TouchableOpacity>
      </>
    );
  }

  function renderPrice() {
    return (
      <>
        <Text style={styles.sectionTitle}>Price You Expect</Text>

        <InputRow
          label="₹ Enter Price"
          placeholder="0"
          value={formatMoney(price)}
          onChangeText={t => setPrice(t.replace(/\D/g, ''))}
          keyboardType="numeric"
        />
        <Text style={styles.hint}>{numberToWordsIN(price)}</Text>

        <InputRow
          label="₹ Basic Price/sqft"
          placeholder="0"
          value={formatMoney(basicPrice)}
          onChangeText={t => setBasicPrice(t.replace(/\D/g, ''))}
          keyboardType="numeric"
        />
        <Text style={styles.hint}>{numberToWordsIN(basicPrice)}</Text>

        <InputRow
          label="₹ Floor PLC/sqft"
          placeholder="0"
          value={formatMoney(floorPLC)}
          onChangeText={t => setFloorPLC(t.replace(/\D/g, ''))}
          keyboardType="numeric"
        />
        <Text style={styles.hint}>{numberToWordsIN(floorPLC)}</Text>

        <InputRow
          label="₹ Facing PLC/sqft"
          placeholder="0"
          value={formatMoney(facingPLC)}
          onChangeText={t => setFacingPLC(t.replace(/\D/g, ''))}
          keyboardType="numeric"
        />
        <Text style={styles.hint}>{numberToWordsIN(facingPLC)}</Text>

        <Text style={[styles.label, { marginTop: 8 }]}>₹ Open Car Parking</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="0"
            value={formatMoney(openParkingPrice)}
            onChangeText={t => setOpenParkingPrice(t.replace(/\D/g, ''))}
            keyboardType="numeric"
          />
          <TouchableOpacity
            style={{ marginLeft: 12 }}
            onPress={() =>
              openGenericModal(['1 Unit', '2 Units', '3 Units'], 'Select Units')
            }
          >
            <Text style={{ color: '#999' }}>
              {openParkingUnits || 'Select Units'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.hint}>Zero</Text>
        <TouchableOpacity
          onPress={() => setOpenParkingFree(s => !s)}
          style={styles.checkboxRow}
        >
          <View
            style={[styles.checkbox, openParkingFree && styles.checkboxChecked]}
          >
            {openParkingFree && (
              <Ionicons name="checkmark" size={14} color="#fff" />
            )}
          </View>
          <Text style={{ marginLeft: 8 }}>Mark as Free</Text>
        </TouchableOpacity>

        <Text style={[styles.label, { marginTop: 18 }]}>
          ₹ Covered Car Parking
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="0"
            value={formatMoney(coveredParkingPrice)}
            onChangeText={t => setCoveredParkingPrice(t.replace(/\D/g, ''))}
            keyboardType="numeric"
          />
          <TouchableOpacity
            style={{ marginLeft: 12 }}
            onPress={() =>
              openGenericModal(['1 Unit', '2 Units'], 'Select Units')
            }
          >
            <Text style={{ color: '#999' }}>
              {coveredParkingUnits || 'Select Units'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.hint}>Zero</Text>
        <TouchableOpacity
          onPress={() => setCoveredParkingFree(s => !s)}
          style={styles.checkboxRow}
        >
          <View
            style={[
              styles.checkbox,
              coveredParkingFree && styles.checkboxChecked,
            ]}
          >
            {coveredParkingFree && (
              <Ionicons name="checkmark" size={14} color="#fff" />
            )}
          </View>
          <Text style={{ marginLeft: 8 }}>Mark as Free</Text>
        </TouchableOpacity>

        <InputRow
          label="₹ Enter Booking/Token Amount (optional)"
          placeholder=""
          value={formatMoney(bookingAmount)}
          onChangeText={t => setBookingAmount(t.replace(/\D/g, ''))}
          keyboardType="numeric"
        />
        <Text style={styles.hint}>{numberToWordsIN(bookingAmount)}</Text>

        <TouchableOpacity
          style={[styles.selector, { marginTop: 10 }]}
          onPress={() =>
            openGenericModal(['2%', '3%', '4%'], 'Select Brokerage')
          }
        >
          <Text>{brokerage || 'Select Brokerage'}</Text>
          <Ionicons name="chevron-down" size={18} color="#999" />
        </TouchableOpacity>
      </>
    );
  }

  function renderPhotos() {
    return (
      <>
        <Text style={styles.sectionTitle}>
          Genuine Property Photos to Attract 10x users & get 40% better
          Visibility
        </Text>
        <View style={styles.photoCard}>
          <TouchableOpacity
            style={styles.plusBox}
            onPress={() => {
              setPhotosAdded(true);
            }}
          >
            <Ionicons name="add" size={34} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shareBtn}
            onPress={() => {
              setPhotosAdded(true);
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              Share Photos Now
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.bigOutlineBtn, { marginTop: 18 }]}
          onPress={() => setPhotosAdded(false)}
        >
          <Text style={{ color: '#333' }}>Add Photos Later</Text>
        </TouchableOpacity>
      </>
    );
  }

  function renderReview() {
    return (
      <>
        <Text style={styles.sectionTitle}>
          Hi {userdetails.username}, Please Complete these Important steps to
          get Responses
        </Text>

        <View style={styles.whiteCard}>
          <Text style={{ fontWeight: '700' }}>
            You haven't added any photos.
          </Text>
          <Text style={{ marginTop: 8 }}>
            85% sellers get 10X more responses by adding photos
          </Text>
          <TouchableOpacity
            style={{ marginTop: 12 }}
            onPress={() => setStepIndex(STEPS.indexOf('photos'))}
          >
            <Text style={{ color: '#b9151b', fontWeight: '700' }}>
              Add Photos Now
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
          Other Details
        </Text>

        {Object.keys(amenities).map(k => {
          const label = {
            rainHarvesting: 'Rain Water Harvesting',
            reservedParking: 'Reserved Parking',
            security: 'Security',
            serviceLift: 'Service/Goods Lift',
            swimmingPool: 'Swimming Pool',
            vaastu: 'Vaastu Compliant',
            waste: 'Waste Disposal',
          }[k];
          return (
            <View key={k} style={styles.row}>
              <Text style={styles.rowText}>{label}</Text>
              <TouchableOpacity
                onPress={() => setAmenities(s => ({ ...s, [k]: !s[k] }))}
              >
                <View
                  style={[
                    styles.checkboxSmall,
                    amenities[k] && styles.checkboxSmallChecked,
                  ]}
                >
                  {amenities[k] && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  )}
                </View>
              </TouchableOpacity>
            </View>
          );
        })}

        <Text style={[styles.sectionHeader, { marginTop: 12 }]}>
          Type of Ownership
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
          {['Freehold', 'Leasehold', 'Power Of Attorney'].map(o => (
            <OptionTile
              key={o}
              label={o}
              selected={ownershipType === o}
              onPress={() => setOwnershipType(o)}
              style={{ width: '32%', marginRight: 6 }}
            />
          ))}
        </View>

        <InputRow
          label="What is special about your property"
          placeholder="Write answer"
          value={specialAbout}
          onChangeText={setSpecialAbout}
        />
        <InputRow
          label="Nearby Landmarks"
          placeholder="Write answer"
          value={nearbyLandmark}
          onChangeText={setNearbyLandmark}
        />

        <Text style={[styles.sectionTitle, { marginTop: 14 }]}>
          Add your Review
        </Text>
        <Text style={styles.hint}>
          Post a review about the locality & share your knowledge
        </Text>

        <Text style={[styles.subHeading, { marginTop: 12 }]}>
          Overall rating
        </Text>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <TouchableOpacity
              key={i}
              onPress={() => setReviewRatings(s => ({ ...s, overall: i }))}
            >
              <Ionicons
                name={reviewRatings.overall >= i ? 'star' : 'star-outline'}
                size={28}
                color="#ffc107"
                style={{ marginRight: 6 }}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.subHeading, { marginTop: 12 }]}>
          Tell us more about this locality
        </Text>
        <TextInput
          style={[styles.textarea]}
          placeholder="Tell us what you like & dislike about this locality."
          value={reviewText}
          onChangeText={setReviewText}
          multiline
          numberOfLines={6}
        />

        {/* Bottom area for Skip and Post Review */}
        <View style={{ height: 24 }} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate('home')}
            style={{
              paddingVertical: 12,
              paddingHorizontal: 18,
              borderRadius: 6,
              borderWidth: 1,
              borderColor: '#e6e6e6',
            }}
          >
            <Text style={{ color: '#333', fontWeight: '700' }}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('home')}
            style={{
              backgroundColor: '#b9151b',
              paddingVertical: 12,
              paddingHorizontal: 18,
              borderRadius: 6,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              POST REVIEW
            </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  }

  function renderSuccess() {
    return (
      <>
        <Text style={styles.heroTitle}>Congratulations!</Text>
        <Text style={styles.subtitle}>
          Your Property has been posted successfully.
        </Text>

        <View style={[styles.whiteCard, { marginTop: 18 }]}>
          <Text>ID: {propertyId} </Text>
          <Text>Expiry on: Dec 22, '25</Text>
          <Text style={{ marginTop: 8, color: '#666' }}>
            Status: Under screening, will be live in 24 hours.
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 22 }]}>
          Write your point of view about Hebbal
        </Text>
        <TouchableOpacity>
          <View style={styles.bigCTA}>
            <Text style={{ fontWeight: '700', color: '#fff' }}>
              Add Your Review
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.bigOutlineBtn, { marginTop: 18 }]}
          onPress={() => navigation.navigate('home')}
        >
          <Text style={{ color: '#333' }}>Skip</Text>
        </TouchableOpacity>
      </>
    );
  }

  function renderCurrentStep() {
    const key = STEPS[stepIndex];
    switch (key) {
      case 'intro':
        return renderIntro();
      case 'package':
        return renderPackage();
      case 'postFor':
        return renderPostFor();
      case 'propertyCategory':
      case 'propertySubtype':
        return renderPropertyCategory();
      case 'location':
        return renderLocation();
      case 'details':
        return renderDetails();
      case 'price':
        return renderPrice();
      case 'photos':
        return renderPhotos();
      case 'review':
        return renderReview();
      case 'success':
        return renderSuccess();
      default:
        return <Text>Unknown</Text>;
    }
  }

  return (
    <View style={styles.screen}>
      <HeaderWithProgress
        title="Property Details"
        stepIndex={stepIndex}
        totalSteps={STEPS.length}
        onBack={back}
      />

      <View style={styles.progressHeader}>
        <Text style={styles.smallGray}>
          Property Details ({Math.round((stepIndex / (STEPS.length - 1)) * 100)}
          %)
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {renderCurrentStep()}
        <View style={{ height: 120 }} />
      </ScrollView>

      {STEPS[stepIndex] !== 'success' && (
        <TouchableOpacity style={styles.continueButton} onPress={next}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>CONTINUE</Text>
        </TouchableOpacity>
      )}

      <ModalPicker
        visible={genericModalVisible}
        title={genericModalTitle}
        data={genericModalList}
        onClose={() => setGenericModalVisible(false)}
        onSelect={item => {
          if (genericModalTitle === 'Select Package') setSelectedPackage(item);
          else if (genericModalTitle === 'Select Units') {
            // assign to the last-open parking selector by checking which is empty (prefer open if empty)
            if (!openParkingUnits) setOpenParkingUnits(item);
            else if (!coveredParkingUnits) setCoveredParkingUnits(item);
            else {
              // fallback: set open
              setOpenParkingUnits(item);
            }
          } else if (genericModalTitle.includes('Floor')) {
            if (genericModalTitle.includes('Total')) setTotalFloors(item);
            else setFloorNumber(item);
          } else if (genericModalTitle === 'Select Brokerage')
            setBrokerage(item);
        }}
      />
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F9FC' }, // Background

  header: {
    backgroundColor: '#243B8E', // Primary
    paddingTop: Platform.OS === 'ios' ? 36 : 10,
    paddingBottom: 8,
    paddingHorizontal: 12,
  },

  headerLeft: {
    position: 'absolute',
    left: 12,
    top: Platform.OS === 'ios' ? 40 : 14,
  },

  headerCenter: { alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },

  progressContainer: { marginTop: 8 },
  smallGray: { color: '#6B7280', fontSize: 12 }, // accent gray

  segmentRow: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
  },

  segment: {
    height: 6,
    borderRadius: 6,
    marginRight: 8,
    flex: 1,
  },

  segmentFilled: { backgroundColor: '#243B8E' }, // Primary

  segmentEmpty: { backgroundColor: '#DDE2E9' }, // Secondary

  progressHeader: { padding: 12, backgroundColor: '#fff' },

  content: { padding: 18, paddingBottom: 140 },

  heroTitle: { fontSize: 34, fontWeight: '800', color: '#243B8E' }, // Primary

  subtitle: { marginTop: 8, color: '#6B7280' }, // Gray

  whiteCard: {
    backgroundColor: '#fff',
    padding: 14,
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#DDE2E9', // Secondary
    borderRadius: 6,
  },

  smallBadge: {
    backgroundColor: '#FFECC7', // soft yellow-ish alternative
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 8,
  },

  tipStrip: { marginTop: 18 },

  tipCard: {
    width: 260,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    marginRight: 10,
  },

  sectionTitle: { fontSize: 22, fontWeight: '800', marginTop: 8 },

  selector: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 18,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  radioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9',
  },

  rowText: { fontSize: 16, color: '#243B8E' }, // Primary

  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDE2E9',
  },

  circleSelected: {
    borderColor: '#23A697', // Accent aqua
    backgroundColor: '#E2FAF5',
  },

  tile: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 18,
  },

  tileSelected: {
    backgroundColor: '#E2FAF5', // Light aqua
    borderColor: '#23A697', // Accent aqua
  },

  tileText: { fontSize: 16, color: '#243B8E' },

  sectionHeader: {
    backgroundColor: '#EFF3F8',
    paddingVertical: 10,
    paddingHorizontal: 6,
    fontWeight: '700',
    color: '#243B8E',
  },

  smallTile: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 10,
    marginRight: 8,
    borderRadius: 6,
    minWidth: 46,
    alignItems: 'center',
  },

  smallTileSelected: {
    backgroundColor: '#E2FAF5',
    borderColor: '#23A697',
  },

  inputLabel: { color: '#243B8E', marginBottom: 6 },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9',
    paddingVertical: 8,
    fontSize: 16,
    minHeight: 36,
    color: '#243B8E',
  },

  hint: { color: '#6B7280', marginTop: 6 },

  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },

  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#243B8E',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxChecked: {
    backgroundColor: '#243B8E',
    borderColor: '#243B8E',
  },

  checkboxSmall: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    borderRadius: 6,
  },

  checkboxSmallChecked: {
    backgroundColor: '#23A697',
    borderColor: '#23A697',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textarea: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    borderRadius: 6,
    padding: 12,
    minHeight: 120,
  },

  photoCard: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 18,
    marginTop: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  plusBox: {
    width: 64,
    height: 64,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  shareBtn: {
    backgroundColor: '#F96A38', // CTA
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 28,
    marginTop: 8,
  },

  bigOutlineBtn: {
    borderWidth: 1,
    borderColor: '#DDE2E9',
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 28,
  },

  bigCTA: {
    backgroundColor: '#F96A38',
    padding: 16,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 20,
  },

  continueButton: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    backgroundColor: '#F96A38',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  modalCard: {
    maxHeight: '70%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
  },

  modalRow: { padding: 16 },

  whiteCardLightBorder: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDE2E9',
    padding: 12,
    borderRadius: 6,
  },
});
