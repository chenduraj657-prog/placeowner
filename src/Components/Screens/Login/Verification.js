// File: src/Container/screens/Verification.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import bg1 from '../../../assets/bg-icon-1.png';
import bg2 from '../../../assets/leftPanel-Bg.jpg';
import { connect } from 'react-redux';
import { LoginRequest } from '../../../Container/Login/Login-slice';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const Verification = ({
  value,
  setshowverification,
  type,
  Loginrequest,
  logindata,
}) => {
  const insets = useSafeAreaInsets();
  const [otp, setOtp] = useState('');
  const [count, setCount] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [sending, setSending] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    if (!logindata) return;
    if (logindata.message) {
      AsyncStorage.setItem('userToken', logindata.token);
      AsyncStorage.setItem('userData', JSON.stringify(logindata.user))
        .then(() => {
          console.log('User data saved successfully');
          navigation.navigate('MainTabs');
        })
        .catch(error => {
          console.log('Error saving data:', error);
        });
    }
  }, [logindata]);

  useEffect(() => {
    setCanResend(false);
    setCount(30);
    const timer = setInterval(() => {
      setCount(c => {
        if (c <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const onContinue = () => {
    // if (!otp.trim()) {
    //   return Alert.alert('Validation', 'Please enter verification code');
    // }
    const params = {
      email: value,
      otp,
    };
    Loginrequest(params);
  };

  const onResendWhatsApp = () => {
    if (!canResend) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setCanResend(false);
      setCount(30);
      const timer = setInterval(() => {
        setCount(c => {
          if (c <= 1) {
            clearInterval(timer);
            setCanResend(true);
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    }, 800);
  };

  const onResendSms = () => {
    if (!canResend) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setCanResend(false);
      setCount(30);
      const timer = setInterval(() => {
        setCount(c => {
          if (c <= 1) {
            clearInterval(timer);
            setCanResend(true);
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    }, 800);
  };

  return (
    <View style={[styles.container, { backgroundColor: '#243B8E' }]}>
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

        <View style={styles.contentContainer}>
          <TouchableOpacity
            style={[
              styles.backBtn,
              { top: insets.top + 10 } // Adjust back button position with safe area
            ]}
            onPress={() => setshowverification(false)}
          >
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          <View style={styles.mainContent}>
            <Text style={styles.infoText}>
              You'll receive a verification code via{' '}
              {type === 'phone' ? 'SMS' : 'Email'} on
              <Text style={{ fontWeight: '700' }}> {value}</Text>, if you are
              registered with us.
            </Text>

            <Text style={styles.heading}>
              Login/Sign Up to Showcase your{'\n'}
              <Text style={styles.highlight}>property to 50 Lac+ buyers.</Text>
            </Text>

            <View style={styles.inputWrapper}>
              <TextInput
                value={value}
                editable={false}
                style={styles.phoneInput}
              />
            </View>

            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="Enter Verification Code"
                placeholderTextColor="#999"
                style={styles.input}
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
              />
            </View>

            <TouchableOpacity style={styles.continueBtn} onPress={onContinue}>
              <Text style={styles.continueText}>CONTINUE</Text>
            </TouchableOpacity>

            <Text style={styles.resendText}>
              Not received the OTP yet? Try again in{' '}
              {count > 0 ? `${count} sec` : '0 sec'}
            </Text>

            <TouchableOpacity
              style={[styles.whatsappBtn, canResend ? {} : styles.disabledBtn]}
              onPress={onResendWhatsApp}
              disabled={!canResend || sending}
            >
              <Icon
                name="logo-whatsapp"
                size={18}
                color={canResend ? '#2b8a3e' : '#a0a0a0'}
                style={{ marginRight: 8 }}
              />
              <Text
                style={[
                  styles.whatsappText,
                  canResend ? {} : styles.disabledText,
                ]}
              >
                {sending ? 'Sending...' : 'Resend on WhatsApp'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onResendSms} disabled={!canResend}>
              <Text style={[styles.smsText, !canResend && styles.disabledText]}>
                Resend on SMS
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.terms}>Terms & Conditions apply</Text>
        </View>
      </ImageBackground>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    logindata: state.Login.logindata,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    Loginrequest: data => dispatch(LoginRequest(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Verification);

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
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
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  infoText: {
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 12,
    paddingHorizontal: 6,
    marginTop: 40, // Add margin to account for back button
  },
  heading: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 26,
  },
  highlight: {
    color: '#23A697',
    fontWeight: '700',
  },
  inputWrapper: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  phoneInput: {
    height: 44,
    fontSize: 15,
    color: '#243B8E',
  },
  input: {
    height: 44,
    fontSize: 15,
    color: '#243B8E',
  },
  continueBtn: {
    backgroundColor: '#F96A38',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  continueText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  resendText: {
    textAlign: 'center',
    color: '#DDE2E9',
    marginTop: 12,
    marginBottom: 12,
  },
  whatsappBtn: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    marginBottom: 10,
  },
  whatsappText: {
    color: '#6B7280',
    fontSize: 15,
  },
  smsText: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 8,
    textDecorationLine: 'underline',
  },
  disabledBtn: {
    opacity: 0.7,
    backgroundColor: '#DDE2E9',
  },
  disabledText: {
    color: '#6B7280',
  },
  terms: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 20,
    paddingHorizontal: 18,
  },
});