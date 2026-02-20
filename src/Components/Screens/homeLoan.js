import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import ChatBot from '../Chatbot';
export default function HomeLoan() {
  const navigation = useNavigation();

   return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Home Loan</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Hero Banner */}
          <View style={styles.heroBanner}>
            <MaterialCommunityIcons name="home-city" size={60} color="#fff" />
            <Text style={styles.heroTitle}>Get the Best Home Loan</Text>
            <Text style={styles.heroSubtitle}>
              Low interest rates starting at 8.5% p.a.
            </Text>
          </View>

          {/* Loan Calculator Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Loan Calculator</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Loan Amount (₹)</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 50,00,000"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                />
                <Text style={styles.inputSuffix}>₹</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Interest Rate (%)</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 8.5"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                />
                <Text style={styles.inputSuffix}>%</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Loan Tenure (Years)</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 20"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                />
                <Text style={styles.inputSuffix}>Yrs</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.calculateBtn}>
              <Text style={styles.calculateBtnText}>Calculate EMI</Text>
            </TouchableOpacity>

            {/* Result Card */}
            <View style={styles.resultCard}>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Monthly EMI</Text>
                <Text style={styles.resultValue}>₹ 43,215</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Total Interest</Text>
                <Text style={styles.resultValue}>₹ 53,71,600</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Total Payment</Text>
                <Text style={styles.resultValue}>₹ 1,03,71,600</Text>
              </View>
            </View>
          </View>

          {/* Features Grid */}
          <Text style={styles.sectionTitle}>Why Choose Us</Text>
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <Ionicons name="trending-down" size={32} color="#F96A38" />
              <Text style={styles.featureTitle}>Low Interest</Text>
              <Text style={styles.featureDesc}>Starting at 8.5% p.a.</Text>
            </View>

            <View style={styles.featureCard}>
              <Ionicons name="time" size={32} color="#F96A38" />
              <Text style={styles.featureTitle}>Quick Approval</Text>
              <Text style={styles.featureDesc}>Within 24 hours</Text>
            </View>

            <View style={styles.featureCard}>
              <Ionicons name="document-text" size={32} color="#F96A38" />
              <Text style={styles.featureTitle}>Minimal Docs</Text>
              <Text style={styles.featureDesc}>Only 4 documents</Text>
            </View>

            <View style={styles.featureCard}>
              <Ionicons name="shield-checkmark" size={32} color="#F96A38" />
              <Text style={styles.featureTitle}>Zero Hidden Fees</Text>
              <Text style={styles.featureDesc}>No processing fee</Text>
            </View>
          </View>

          {/* Banks Section */}
          <View style={styles.banksSection}>
            <Text style={styles.sectionTitle}>Partner Banks</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.bankCard}>
                <Text style={styles.bankName}>SBI</Text>
                <Text style={styles.bankRate}>8.5% - 9.2%</Text>
              </View>
              <View style={styles.bankCard}>
                <Text style={styles.bankName}>HDFC</Text>
                <Text style={styles.bankRate}>8.7% - 9.4%</Text>
              </View>
              <View style={styles.bankCard}>
                <Text style={styles.bankName}>ICICI</Text>
                <Text style={styles.bankRate}>8.6% - 9.3%</Text>
              </View>
              <View style={styles.bankCard}>
                <Text style={styles.bankName}>Axis</Text>
                <Text style={styles.bankRate}>8.8% - 9.5%</Text>
              </View>
            </ScrollView>
          </View>

          {/* Apply Button */}
          <TouchableOpacity style={styles.applyBtn}>
            <Text style={styles.applyBtnText}>Apply for Home Loan</Text>
          </TouchableOpacity>

          {/* Footer Space */}
          <View style={{ height: 20 }} />
        </ScrollView>
        
        {/* ChatBot Component */}
     
      </SafeAreaView>
         <ChatBot />
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  header: {
    backgroundColor: '#243B8E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  heroBanner: {
    backgroundColor: '#243B8E',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 12,
  },
  heroSubtitle: {
    color: '#DDE2E9',
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#243B8E',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDE2E9',
    borderRadius: 8,
    backgroundColor: '#F7F9FC',
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
    fontSize: 14,
  },
  inputSuffix: {
    paddingRight: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  calculateBtn: {
    backgroundColor: '#F96A38',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  calculateBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  resultCard: {
    backgroundColor: '#F7F9FC',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDE2E9',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  resultLabel: {
    color: '#6B7280',
    fontSize: 14,
  },
  resultValue: {
    color: '#243B8E',
    fontWeight: '700',
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#243B8E',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#243B8E',
    marginTop: 8,
  },
  featureDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'center',
  },
  banksSection: {
    marginTop: 8,
  },
  bankCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginLeft: 16,
    marginRight: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  bankName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#243B8E',
  },
  bankRate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  applyBtn: {
    backgroundColor: '#243B8E',
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  applyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
