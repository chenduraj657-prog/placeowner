import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Header from '../Header/Header';
import Footer from '../Screens/Footer/Footer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProjectCard from '../../Common/ProjectCard';
import axiosInstance from '../../utils/AxiosConfig';

const Home = () => {
  const dummyProjects = [
    {
      id: 1,
      title: 'Sobha Hamptons Townp...',
      priceLabel: '₹ 1.12 Cr',
      propertyType: 'Multistorey Apartment',
      location: 'Anekal',
      imageUrl: null, // or real image URL
    },
    {
      id: 2,
      title: 'Another Premium Project',
      priceLabel: '₹ 85 Lac',
      propertyType: 'Apartment',
      location: 'Whitefield',
      imageUrl: null,
    },
  ];
  const [search, setSearch] = useState('');
  const [userdetails, setuserdetails] = useState([]);
  const [newlanchdata, setnewlanchdata] = useState([]);

  // console.log('userdetails--->',userdetails)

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
    const fetchnewluchdata = async () => {
      try {
        const res = await axiosInstance.get('listProperties');
        // console.log('homeres------>', res)
        setnewlanchdata(res.data.data);
      } catch (e) {
        console.log('Failed to load Home New lauch data:', e);
      }
    };
    fetchnewluchdata();
    fetchUserDetails();
  }, []);

  const recentCards = [
    { title: 'Bangalore', subtitle: '1,2 BHK Flat, House...' },
    { title: 'Start new Search', subtitle: '' },
  ];
  return (
    <>
      <Header />
      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <View style={styles.heroTextWrap}>
          <Text style={styles.greeting}>
            {userdetails.username}, Let's continue your search
          </Text>
        </View>
        <View style={styles.tabsRow}>
          <Text style={[styles.tabLabel, styles.tabActive]}>Recent Search</Text>
          <Text style={styles.tabLabel}>Requested</Text>
          <Text style={styles.tabLabel}>Shortlisted</Text>
          <Text style={styles.tabLabel}>Contacted</Text>
        </View>

        <View style={styles.cardsRow}>
          {recentCards.map((c, i) => (
            <TouchableOpacity style={styles.card} key={i}>
              {i === 0 ? (
                <>
                  <Text style={styles.cardTop}>YOUR SEARCH</Text>
                  <Text style={styles.cardTitle}>{c.title}</Text>
                  <Text style={styles.cardSub}>View All</Text>
                </>
              ) : (
                <Text style={styles.plus}>＋</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.ctaBox}>
          <Text style={styles.ctaTitle}>Planning to Rent Your Property?</Text>
          <TouchableOpacity style={styles.ctaBtn}>
            <Text style={styles.ctaBtnText}>Post FREE AD</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            What type of property are you looking for?
          </Text>
          <Text style={styles.sectionSub}>
            Choose BHK, Budget and Location to find the best matches.
          </Text>
        </View>
        <View style={styles.projectsSection}>
          {/* SECTION TITLE */}
          {/* <Text style={styles.sectionTitle}>Projects In Bangalore</Text>
          <View style={styles.titleUnderlineWrap}>
            <View style={styles.titleUnderline} />
          </View> */}

          {/* TAB - Newly Launched */}
          <View style={styles.tabRow}>
            <Text style={styles.activeTabText}>Newly Launched</Text>
          </View>
          <View style={styles.activeTabUnderline} />

          {/* HORIZONTAL SCROLL CARDS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsRowone}
          >
            {newlanchdata.map((p, index) => (
              <ProjectCard
                key={`${p.id}`}
                title={p.title}
                priceLabel={p.price}
                propertyType={p.property_type}
                location={p.city}
                imageUrl={p.imageUrl}
                States={p.state}
              />
            ))}
          </ScrollView>
        </View>

        {/* <View style={{ height: 340 }} /> */}
      </ScrollView>
      <Footer />
    </>
  );
};

const styles = StyleSheet.create({
  heroTextWrap: { paddingVertical: 6 },
  greeting: { fontSize: 20, color: '#0f172a', fontWeight: '600' },
  tabsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
    alignItems: 'center',
  },
  tabLabel: { color: '#6b7280', marginRight: 14 },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#b91c1c',
    paddingBottom: 6,
    color: '#111827',
  },

  cardsRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  card: {
    width: 160,
    height: 110,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eef2f6',
    padding: 12,
    marginRight: 12,
    justifyContent: 'center',
  },
  cardTop: { fontSize: 11, color: '#6b7280', marginBottom: 6 },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  cardSub: { color: '#b91c1c', marginTop: 8 },
  plus: { textAlign: 'center', fontSize: 26, color: '#6b7280' },

  ctaBox: {
    marginTop: 18,
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 14,
    borderWidth: 1,
    borderColor: '#eef2f6',
  },
  ctaTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  ctaBtn: {
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#f1f1f1',
    alignSelf: 'flex-start',
  },
  ctaBtnText: { color: '#b91c1c', fontWeight: '700' },

  section: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eef2f6',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  sectionSub: { color: '#6b7280', marginTop: 6 },
  projectsSection: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222222',
    paddingHorizontal: 16,
  },
  titleUnderlineWrap: {
    paddingHorizontal: 16,
    marginTop: 4,
  },
  titleUnderline: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFC107', // yellow accent like screenshot
  },
  tabRow: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  activeTabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  activeTabUnderline: {
    marginTop: 4,
    marginLeft: 16,
    width: 90,
    height: 3,
    backgroundColor: '#243B8E', // red line under "Newly Launched"
    borderRadius: 2,
  },
  cardsRowone: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
});

export default Home;
