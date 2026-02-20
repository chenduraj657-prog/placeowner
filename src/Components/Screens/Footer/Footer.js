import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';

export default function FooterSimple({ activeRoute }) {
  const navigation = useNavigation();
  // navigation is react-navigation navigation prop passed from screen
  return (
    <View style={f.container}>
      <TouchableOpacity
        style={f.tab}
        onPress={() => navigation.navigate('topmatches')}
      >
        <Feather
          name="thumbs-up"
          size={20}
          color={activeRoute === 'TopMatches' ? '#243B8E' : '#6B7280'}
        />
        <Text style={[f.tabText, activeRoute === 'TopMatches' && f.tabActive]}>
          Top Matches
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={f.tab}
        onPress={() => navigation.navigate('valuation')}
      >
        <Feather
          name="trending-up"
          size={20}
          color={activeRoute === 'Valuation' ? '#243B8E' : '#6B7280'}
        />
        <Text style={[f.tabText, activeRoute === 'Valuation' && f.tabActive]}>
          Valuation
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={f.postWrap}
        onPress={() => navigation.navigate('postproperty')}
      >
        <View style={f.postBtn}>
          <Feather name="plus" size={24} color="#fff" />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={f.tab}
        onPress={() => navigation.navigate('mbprime')}
      >
        <Feather
          name="star"
          size={20}
          color={activeRoute === 'MBPrime' ? '#243B8E' : '#6B7280'}
        />
        <Text style={[f.tabText, activeRoute === 'MBPrime' && f.tabActive]}>
          MB Prime
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={f.tab}
        onPress={() => navigation.navigate('you')}
      >
        <Feather
          name="user"
          size={20}
          color={activeRoute === 'You' ? '#243B8E' : '#6B7280'}
        />
        <Text style={[f.tabText, activeRoute === 'You' && f.tabActive]}>
          You
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const f = StyleSheet.create({
  container: {
    height: 72,
    backgroundColor: '#F7F9FC', // Background
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: '#DDE2E9', // Secondary
  },

  tab: { flex: 1, alignItems: 'center' },

  tabText: {
    color: '#6B7280', // Accent Gray
    fontSize: 12,
  },

  tabActive: {
    color: '#243B8E', // Primary
    fontWeight: '700',
  },

  postWrap: { flex: 1, alignItems: 'center' },

  postBtn: {
    width: 76,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#F96A38', // CTA
    alignItems: 'center',
    justifyContent: 'center',
    top: -18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
  },

  postPlus: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 20,
  },
});
