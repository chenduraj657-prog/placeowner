import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HeaderSearch({ navigation }) {
  return (
    <View style={styles.searchCard}>
      <TouchableOpacity onPress={() => navigation.navigate('chat')}>
        <View style={styles.searchInner}>
          <TouchableOpacity style={styles.typeSelector}>
            <Text style={styles.typeText}>Rent ▾</Text>
          </TouchableOpacity>
          <Text style={styles.searchInput}>Search</Text>
          <TouchableOpacity style={styles.nearBtn}>
            <Text style={styles.nearTxt}>Near me ⊕</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  searchCard: { marginTop: 2 },
  searchInner: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeSelector: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRightWidth: 1,
    borderRightColor: '#DDE2E9',
  },
  typeText: { color: '#6B7280', fontWeight: '600' },
  searchInput: {
    flex: 1,
    paddingHorizontal: 10,
    color: '#111827',
  },
  nearBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#DDE2E9',
    borderRadius: 8,
  },
  nearTxt: { color: '#243B8E', fontWeight: '700' },
});