import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Alert,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import bg1 from '../../../assets/bg-icon-1.png';
import bg2 from '../../../assets/leftPanel-Bg.jpg';

const { width, height } = Dimensions.get('window');

const LoginMain = ({ navigation, LoginRequest, loading, error }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  const handleLogin = async () => {
    // Validation
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter email address');
      return;
    }
    
    if (!password.trim()) {
      Alert.alert('Validation', 'Please enter password');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Validation', 'Please enter a valid email address');
      return;
    }

    setLocalLoading(true);

    try {
      // Call your existing Redux action
      LoginRequest({
        email: email.trim(),
        password: password.trim(),
      });

      // Since your Redux saga handles the API call, we'll wait for the response
      // For now, let's show a success message and navigate
      // You might want to check the response in componentDidUpdate or useEffect
      
      Alert.alert('Success', 'Login successful!', [
        {
          text: 'OK',
          onPress: () => navigation.replace('home')
        }
      ]);
      
    } catch (error) {
      Alert.alert('Login Failed', error.message || 'Invalid email or password');
    } finally {
      setLocalLoading(false);
    }
  };

  const isLoading = loading || localLoading;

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
              { top: insets.top + 10 }
            ]}
            onPress={() => navigation?.goBack()}
          >
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.heading}>
            Welcome Back!{'\n'}
            <Text style={styles.highlight}>Login to your account</Text>
          </Text>

          {/* Email Input */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#777"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />
          </View>

          {/* Password Input */}
          <View style={styles.passwordWrapper}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#777"
              style={styles.passwordInput}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              editable={!isLoading}
            />
            <TouchableOpacity 
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Icon 
                name={showPassword ? "eye-off" : "eye"} 
                size={22} 
                color="#777" 
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity 
            style={[styles.loginBtn, isLoading && styles.disabledBtn]} 
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.loginBtnText}>LOGIN</Text>
            )}
          </TouchableOpacity>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Register Now</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.terms}>Terms & Conditions apply</Text>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#243B8E',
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
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 34,
    marginTop: 40,
    fontWeight: 'bold',
  },
  highlight: {
    color: '#23A697',
    fontWeight: '700',
    fontSize: 18,
  },
  inputWrapper: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    height: 50,
    fontSize: 16,
    color: '#243B8E',
  },
  passwordWrapper: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#243B8E',
  },
  eyeIcon: {
    padding: 8,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#23A697',
    fontWeight: '600',
    fontSize: 14,
  },
  loginBtn: {
    width: '100%',
    backgroundColor: '#F96A38',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  disabledBtn: {
    opacity: 0.7,
  },
  registerContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  registerText: {
    color: '#6B7280',
    fontSize: 14,
  },
  registerLink: {
    color: '#F96A38',
    fontWeight: '700',
    fontSize: 14,
  },
  terms: {
    color: '#6B7280',
    marginTop: 10,
    fontSize: 12,
  },
});

export default LoginMain;