// File: src/Container/screens/Register.js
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
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Background images (your paths)
import bg1 from '../../../assets/bg-icon-1.png';
import bg2 from '../../../assets/leftPanel-Bg.jpg';
import captchaImage from '../../../assets/captcha.png';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const Register = ({ RegisterRequest, Roledata }) => {
  const [selectedType, setSelectedType] = useState('buyer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const navigation = useNavigation();

  const roleMap = {
    buyer: 2,
    agent: 4,
    builder: 3,
  };

  const onclicklogin = () => {
    navigation.navigate('Login');
  };

  const onRegisterPress = () => {
    if (!name.trim()) return Alert.alert('Validation', 'Please enter name');
    if (!email.trim()) return Alert.alert('Validation', 'Please enter email');
    if (!password)
      return Alert.alert('Validation', 'Please enter password (min 6 chars)');
    // if (password.length < 6)
    //   return Alert.alert(
    //     'Validation',
    //     'Password must be at least 6 characters',
    //   );

    const payload = {
      name: name.trim(),
      password,
      email: email.trim(),
      userType: roleMap[selectedType] || 2,
      phone: mobile.trim() || undefined,
      // captcha: captchaAnswer.trim() || undefined,
    };
    console.log('payload--->', payload);

    RegisterRequest(payload);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={bg2} style={styles.background}>
        <Image source={bg1} style={styles.topDecor} resizeMode="cover" />

        <View style={styles.container}>
          {/* Back Icon */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation?.goBack()}
          >
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          {/* Heading */}
          <Text style={styles.heading}>
            Sign Up to Showcase your{'\n'}
            <Text style={styles.highlight}>property to 50 Lac+ buyers.</Text>
          </Text>

          {/* I am */}
          <Text style={styles.label}>I am</Text>

          {/* Selection Tabs */}
          <View style={styles.tabRow}>
            {Roledata &&
              Roledata.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.tabBox,
                      selectedType === item.id && styles.activeTab,
                    ]}
                    onPress={() => setSelectedType(item.id)}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        selectedType === item.id && styles.activeTabText,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
          </View>

          {/* Inputs */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Name"
              placeholderTextColor="#777"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputBox}>
            <TextInput
              placeholder="Email"
              placeholderTextColor="#777"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.passwordBox}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#777"
              style={styles.passwordInput}
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
            <Text style={styles.showText}>SHOW</Text>
          </View>

          {/* Phone Row */}
          <View style={styles.phoneRow}>
            <View style={styles.countryBox}>
              <Text style={styles.countryText}>IND +91</Text>
            </View>

            <TextInput
              placeholder="Mobile Number"
              placeholderTextColor="#777"
              style={styles.phoneInput}
              keyboardType="number-pad"
              value={mobile}
              onChangeText={setMobile}
            />
          </View>

          {/* Captcha */}
          <View style={styles.captchaRow}>
            <View style={styles.captchaImgBox}>
              <Image
                source={captchaImage}
                style={styles.captchaImage}
                resizeMode="contain"
              />
            </View>

            <TouchableOpacity style={styles.refreshBtn}>
              <Icon name="refresh" size={22} color="#444" />
            </TouchableOpacity>

            <TextInput
              placeholder="Answer"
              placeholderTextColor="#777"
              style={styles.captchaInput}
              value={captchaAnswer}
              onChangeText={setCaptchaAnswer}
            />
          </View>

          {/* Register Button */}
          <TouchableOpacity
            style={styles.registerBtn}
            onPress={onRegisterPress}
          >
            <Text style={styles.registerBtnText}>REGISTER</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginbtn} onPress={onclicklogin}>
            <Text style={styles.loginText}>Already Have Account?</Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text style={styles.termsText}>
            By clicking below, you agree to{' '}
            <Text style={styles.tcLink}>Magicbricks T & C</Text>
          </Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#F7F9FC', // background
  },

  topDecor: {
    position: 'absolute',
    top: 0,
    width: width,
    height: 120,
  },

  container: {
    flexGrow: 1,
    flex: 1,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },

  backBtn: {
    marginBottom: 12,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 26,
  },

  highlight: {
    color: '#23A697', // aqua accent
    fontWeight: '700',
  },

  label: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 6,
    marginLeft: 4,
    fontWeight: '600',
  },

  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 16,
  },

  tabBox: {
    flex: 1,
    paddingVertical: 13,
    alignItems: 'center',
  },

  tabText: {
    color: '#6B7280', // accent gray
    fontSize: 14,
  },

  activeTab: {
    backgroundColor: '#DDE2E9', // secondary
  },

  activeTabText: {
    color: '#243B8E', // primary
    fontWeight: '700',
  },

  inputBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 14,
  },

  input: {
    height: 44,
    fontSize: 15,
    color: '#243B8E', // primary
  },

  passwordBox: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 14,
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    height: 44,
    fontSize: 15,
    color: '#243B8E', // primary
  },

  showText: {
    color: '#6B7280', // accent gray
    fontWeight: '600',
  },

  phoneRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  countryBox: {
    width: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    justifyContent: 'center',
    marginRight: 10,
  },

  countryText: {
    color: '#6B7280', // accent gray
    fontSize: 14,
  },

  phoneInput: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 15,
    color: '#243B8E', // primary
  },

  captchaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 6,
    marginBottom: 20,
  },

  captchaImgBox: {
    width: 120,
    height: 50,
    backgroundColor: '#DDE2E9', // secondary
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginRight: 10,
  },

  captchaImage: {
    width: '95%',
    height: '95%',
  },

  refreshBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 6,
  },

  captchaInput: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    borderRadius: 4,
    fontSize: 15,
    color: '#243B8E',
  },

  registerBtn: {
    backgroundColor: '#F96A38', // CTA
    paddingVertical: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 18,
  },

  registerBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  termsText: {
    color: '#6B7280', // accent gray
    textAlign: 'center',
    fontSize: 12,
  },

  tcLink: {
    color: '#F96A38', // CTA
    fontWeight: '600',
  },

  loginbtn: {
    width: '100%',
    backgroundColor: 'rgba(36,59,142,0.85)', // primary with opacity
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },

  loginText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
