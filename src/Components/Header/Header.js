import React from 'react';
import { View, StyleSheet, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HeaderTop from './HeaderTop';
import HeaderSearch from './HeaderSearch';
import QuickIcons from './QuickIcons';

export default function Header({ navigation, activeTab, onTabChange }) {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
      <View style={[
        styles.container,
        { 
          paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
        }
      ]}>
        <View style={styles.headerWrap}>
          <HeaderTop navigation={navigation} />
          <HeaderSearch navigation={navigation} />
          {/* <QuickIcons 
            navigation={navigation} 
            activeTab={activeTab}
            onTabChange={onTabChange}
          /> */}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#243B8E',
  },
  headerWrap: {
    backgroundColor: '#243B8E',
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
});





// import React from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   StyleSheet,
//   SafeAreaView,
//   Platform,
//   StatusBar,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function Header({ value, onChangeText }) {
//   const navigation = useNavigation();
//   const goHome = () => {
//     console.log('Navigating to Home screen');
//     navigation.navigate('homeloan');}

//   return (
//     <>
//       <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
//       <SafeAreaView style={s.safeArea}>
//         <View style={s.headerWrap}>
//           <View style={s.topRow}>
//             <TouchableOpacity style={s.hamburger}>
//               <View style={s.hbLine} />
//               <View style={[s.hbLine, { width: 16 }]} />
//             </TouchableOpacity>

//             <View style={s.logoWrap}>
//               <View style={s.logoBox}>
//                 <Text style={s.logoText}>Ps</Text>
//               </View>
//             </View>

//             <View style={s.rightIcons}>
//               <TouchableOpacity style={s.iconBtn}>
//                 {/* <Text style={s.iconTxt}>🔔</Text> */}
//                 <Ionicons
//                   name="notifications"
//                   size={25}
//                   color="white"
//                   style={{ marginRight: 6 }}
//                 />
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={s.postBtn}
//                 onPress={() => {
//                   navigation.navigate('postproperty');
//                 }}
//               >
//                 <Text style={s.postBtnTxt}>Post Property</Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <View style={s.searchCard}>
//             <TouchableOpacity
//               onPress={() => {
//                 navigation.navigate('chat');
//               }}
//             >
//               <View style={s.searchInner}>
//                 <TouchableOpacity style={s.typeSelector}>
//                   <Text style={s.typeText}>Rent ▾</Text>
//                 </TouchableOpacity>
        
//                 <Text style={s.searchInput}>Search</Text>
//                 <TouchableOpacity style={s.nearBtn}>
//                   <Text style={s.nearTxt}>Near me ⊕</Text>
//                 </TouchableOpacity>
//               </View>
//             </TouchableOpacity>
//           </View>

//           <View style={s.quickIconsRow}>
//             {/* Property Valuation */}
//             <TouchableOpacity style={s.iconCircle}>
//               <Ionicons name="pricetag-outline" size={26} color="#243B8E" />
//             </TouchableOpacity>

//             {/* Site Visits */}
//             <TouchableOpacity style={s.iconCircle}>
//               <Ionicons name="location-outline" size={26} color="#243B8E" />
//             </TouchableOpacity>

//            <TouchableOpacity style={s.iconCircle} onPress={goHome}>
//               <Ionicons name="home-outline" size={26} color="#8f0000" />
//             </TouchableOpacity>

//             {/* Home Interiors */}
//             <TouchableOpacity style={s.iconCircle}>
//               <MaterialCommunityIcons
//                 name="home-city-outline"
//                 size={26}
//                 color="#243B8E"
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </SafeAreaView>
//     </>
//   );
// }

// const s = StyleSheet.create({
//   safeArea: {
//     flex: 0,
//     backgroundColor: '#243B8E',
//     paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
//   },
//   headerWrap: {
//     backgroundColor: '#243B8E', // Primary
//     paddingTop: 18,
//     paddingHorizontal: 16,
//     paddingBottom: 18,
//     borderBottomLeftRadius: 18,
//     borderBottomRightRadius: 18,
//   },
//   topRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   hamburger: { padding: 6 },
//   hbLine: {
//     height: 2,
//     width: 22,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     marginVertical: 2,
//   },
//   logoWrap: { flex: 1, alignItems: 'center' },
//   logoBox: {
//     width: 36,
//     height: 36,
//     borderRadius: 8,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   logoText: { color: '#243B8E', fontWeight: '700' }, // Primary

//   rightIcons: { flexDirection: 'row', alignItems: 'center' },
//   iconBtn: { marginRight: 8 },
//   iconTxt: { color: '#fff', fontSize: 18 },

//   postBtn: {
//     backgroundColor: '#F96A38', // CTA
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20, // Increased for more curved look
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   postBtnTxt: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 13,
//     textAlign: 'center',
//   },

//   searchCard: { marginTop: 2 },
//   searchInner: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 8,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   typeSelector: {
//     paddingHorizontal: 8,
//     paddingVertical: 6,
//     borderRightWidth: 1,
//     borderRightColor: '#DDE2E9', // Secondary
//   },
//   typeText: { color: '#6B7280', fontWeight: '600' }, // Accent gray

//   searchInput: {
//     flex: 1,
//     paddingHorizontal: 10,
//     color: '#111827',
//     // height: 40,
//   },

//   nearBtn: {
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     backgroundColor: '#DDE2E9', // Secondary
//     borderRadius: 8,
//   },
//   nearTxt: { color: '#243B8E', fontWeight: '700' }, // Primary

//   quickIconsRow: {
//     marginTop: 14,
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//   },

//   iconCircle: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//     backgroundColor: '#F7F9FC', // Background
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconCircleText: {
//     color: '#243B8E', // Primary
//     fontSize: 18,
//   },
// });