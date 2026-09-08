import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import BniBottomTabs from './components/BniBottomTabs';
import { COLORS, FONTS } from './theme';

const BniAddBusinessScreen = ({ navigation }) => {
  const [subTab, setSubTab] = useState('Given');
  const [fullName, setFullName] = useState('Harsha Kumar');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] = useState('');
  const [industry, setIndustry] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [city, setCity] = useState('');

  const handleTabPress = (key) => {
    if (key === 'Home') navigation.navigate('BniVendorHomeScreen');
    if (key === 'MyCoupons') navigation.navigate('BniMyCouponsScreen');
    if (key === 'BniConnections') navigation.navigate('BniConnectionsScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={COLORS.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Business</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.subTabRow}>
        <TouchableOpacity
          style={[styles.subTabButton, subTab === 'Ask' && styles.subTabButtonActive]}
          onPress={() => setSubTab('Ask')}
        >
          <Text style={[styles.subTabText, subTab === 'Ask' && styles.subTabTextActive]}>Ask</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.subTabButton, subTab === 'Given' && styles.subTabButtonActive]}
          onPress={() => setSubTab('Given')}
        >
          <Text style={[styles.subTabText, subTab === 'Given' && styles.subTabTextActive]}>Given</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.formContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter Full Name"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Designation</Text>
          <TextInput
            style={styles.input}
            value={designation}
            onChangeText={setDesignation}
            placeholder="Enter Designation"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity style={styles.dropdownInput}>
            <Text style={[styles.dropdownText, !category && styles.placeholder]}>
              {category || 'Select Category'}
            </Text>
            <Feather name="chevron-down" size={18} color={COLORS.textGray} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Industry</Text>
          <TouchableOpacity style={styles.dropdownInput}>
            <Text style={[styles.dropdownText, !industry && styles.placeholder]}>
              {industry || 'Select Industry'}
            </Text>
            <Feather name="chevron-down" size={18} color={COLORS.textGray} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Company Address</Text>
          <TextInput
            style={styles.input}
            value={companyAddress}
            onChangeText={setCompanyAddress}
            placeholder="Enter Company Address"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Enter City"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate('BniConnectionsScreen')}
        >
          <Text style={styles.submitText}>Add Business</Text>
        </TouchableOpacity>
      </ScrollView>

      <BniBottomTabs active="BniConnections" onPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default BniAddBusinessScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { fontFamily: FONTS.bold, fontSize: 17, color: COLORS.textDark },
  subTabRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    padding: 4,
    marginTop: 16,
    marginBottom: 10,
  },
  subTabButton: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  subTabButtonActive: { backgroundColor: COLORS.primary },
  subTabText: { fontFamily: FONTS.semibold, fontSize: 13, color: COLORS.textGray },
  subTabTextActive: { color: COLORS.white },
  formContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40 },
  inputGroup: { marginBottom: 16 },
  label: { fontFamily: FONTS.semibold, fontSize: 13, color: COLORS.textDark, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textDark,
    backgroundColor: COLORS.inputBg,
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
  },
  dropdownText: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textDark },
  placeholder: { color: COLORS.textLight },
  submitButton: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  submitText: { color: COLORS.white, fontFamily: FONTS.bold, fontSize: 15 },
});
