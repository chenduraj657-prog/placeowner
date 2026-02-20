import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function HeaderTop({ navigation }) {
  return (
    <View style={styles.topRow}>
      <TouchableOpacity style={styles.hamburger}>
        <View style={styles.hbLine} />
        <View style={[styles.hbLine, { width: 16 }]} />
      </TouchableOpacity>

      <View style={styles.logoWrap}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>Ps</Text>
        </View>
      </View>

      <View style={styles.rightIcons}>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="notifications" size={25} color="white" style={{ marginRight: 6 }} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.postBtn}
          onPress={() => navigation.navigate('postproperty')}
        >
          <Text style={styles.postBtnTxt}>Post Property</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  hamburger: { padding: 6 },
  hbLine: {
    height: 2,
    width: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginVertical: 2,
  },
  logoWrap: { flex: 1, alignItems: 'center' },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: '#243B8E', fontWeight: '700' },
  rightIcons: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { marginRight: 8 },
  postBtn: {
    backgroundColor: '#F96A38',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postBtnTxt: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
});