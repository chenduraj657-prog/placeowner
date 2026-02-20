import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Alert,
  Platform,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import bg1 from '../../../assets/bg-icon-1.png';
import bg2 from '../../../assets/leftPanel-Bg.jpg';
import captchaPlaceholder from '../../../assets/captcha.png';
import { useNavigation } from '@react-navigation/native';
import Verification from './Verification';

const { width, height } = Dimensions.get('window');

const Login = ({ LoginRequest }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [identifier, setIdentifier] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [showverificaion, setshowverification] = useState(false);
  const [Type, setType] = useState('');

  // Detect phone vs email
  const isPhone = text => {
    const digits = text.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  };
  const trimmed = identifier.trim();

  const onNext = () => {
    if (!trimmed) {
      return Alert.alert('Validation', 'Please enter email or mobile number');
    }

    if (isPhone(trimmed)) {
      setshowverification(true);
      setType('phone');
    } else {
      setshowverification(true);
      setType('email');
    }
  };

  // If showing verification, render it directly
  if (showverificaion) {
    return (
      <Verification
        value={trimmed}
        setshowverification={setshowverification}
        type={Type}
      />
    );
  }

  // Main login screen with safe area handling
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
      <ImageBackground 
        source={bg2} 
        style={[
          styles.background,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,
          }
        ]}
      >
        <Image source={bg1} style={styles.topDecor} resizeMode="cover" />
        
        <View style={styles.centerBox}>
          <TouchableOpacity
            style={[
              styles.backBtn,
              { top: insets.top + 10 } // Adjust back button position with safe area
            ]}
            onPress={() => navigation?.goBack()}
          >
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.heading}>
            Login/Sign Up to Showcase your{'\n'}
            <Text style={styles.highlight}>property to 50 Lac+ buyers.</Text>
          </Text>

          {/* Input value stored in identifier */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter Email or Mobile"
              placeholderTextColor="#777"
              style={styles.input}
              value={identifier}
              onChangeText={setIdentifier}
              keyboardType="default"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.captchaRow}>
            <View style={styles.captchaImageBox}>
              <Image
                source={captchaPlaceholder}
                style={styles.captchaImage}
                resizeMode="contain"
              />
            </View>

            <TouchableOpacity style={styles.refreshBtn}>
              <Icon name="refresh" size={20} color="#444" />
            </TouchableOpacity>

            <TextInput
              placeholder="Answer"
              placeholderTextColor="#999"
              style={[styles.input, styles.captchaAnswer]}
              value={captchaAnswer}
              onChangeText={setCaptchaAnswer}
            />
          </View>

          <TouchableOpacity style={styles.nextBtn} onPress={onNext}>
            <Text style={styles.nextBtnText}>NEXT</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.needHelp}>
            <Text style={styles.needHelpText}>NEED HELP?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerText}>REGISTER WITH US</Text>
          </TouchableOpacity>
          
          <Text style={styles.terms}>Terms & Conditions apply</Text>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#243B8E', // Fallback color
  },
  background: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  topDecor: {
    position: 'absolute',
    top: 0,
    width: width,
    height: 120,
    opacity: 1,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backBtn: {
    position: 'absolute',
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 26,
    marginTop: 40, // Add margin to account for back button
  },
  highlight: {
    color: '#23A697',
    fontWeight: '700',
  },
  inputWrapper: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 14,
  },
  input: {
    height: 44,
    fontSize: 15,
    color: '#243B8E',
  },
  captchaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
    marginBottom: 16,
  },
  captchaImageBox: {
    width: 110,
    height: 46,
    backgroundColor: '#DDE2E9',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  captchaImage: {
    width: '95%',
    height: '95%',
  },
  refreshBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#F7F9FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    borderRadius: 6,
  },
  captchaAnswer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingHorizontal: 12,
    borderColor: '#DDE2E9',
    borderWidth: 1,
  },
  nextBtn: {
    width: '100%',
    backgroundColor: '#F96A38',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  nextBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  needHelp: {
    alignSelf: 'flex-end',
    marginTop: 10,
    marginBottom: 18,
  },
  needHelpText: {
    color: '#23A697',
    fontWeight: '700',
  },
  registerBtn: {
    width: '100%',
    backgroundColor: '#243B8E',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  registerText: {
    color: '#fff',
    fontWeight: '700',
  },
  terms: {
    color: '#6B7280',
    marginTop: 10,
  },
});

export default Login;