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
import BniLogo from './components/BniLogo';
import { COLORS, FONTS } from './theme';

const BniVendorRegistrationScreen = ({ navigation }) => {
  const [category, setCategory] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [shopName, setShopName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [shopImageName, setShopImageName] = useState('');
  const [logoName, setLogoName] = useState('');

  const [role, setRole] = useState('vendor');

  const categories = ['Food & Beverage', 'Beauty & Personal Care', 'Home & Office Interiors', 'Retail'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <BniLogo size="small" />
      </View>

      <ScrollView
        contentContainerStyle={styles.formContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleCard, role === 'user' && styles.roleCardActive]}
            onPress={() => setRole('user')}
          >
            <View style={[styles.roleIconBox, role === 'user' && styles.roleIconBoxActive]}>
              <Feather
                name="user"
                size={16}
                color={role === 'user' ? COLORS.white : COLORS.textGray}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.roleTitle, role === 'user' && styles.roleTitleActive]}>
                User/ Customer
              </Text>
              <Text style={styles.roleSubtitle}>Find & redeem offers</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, role === 'vendor' && styles.roleCardActive]}
            onPress={() => setRole('vendor')}
          >
            <View style={[styles.roleIconBox, role === 'vendor' && styles.roleIconBoxActive]}>
              <Feather
                name="grid"
                size={16}
                color={role === 'vendor' ? COLORS.white : COLORS.textGray}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.roleTitle, role === 'vendor' && styles.roleTitleActive]}>
                Business/ Vendor
              </Text>
              <Text style={styles.roleSubtitle}>Manage coupons & offers</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Vendor Registration</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.dropdownInput}
            onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
          >
            <Text style={[styles.dropdownText, !category && styles.placeholder]}>
              {category || 'Select Category'}
            </Text>
            <Feather name="chevron-down" size={18} color={COLORS.textGray} />
          </TouchableOpacity>
          {showCategoryDropdown && (
            <View style={styles.dropdownMenu}>
              {categories.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(c);
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Shop Name</Text>
          <TextInput
            style={styles.input}
            value={shopName}
            onChangeText={setShopName}
            placeholder="Enter Shop Name"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            value={mobile}
            onChangeText={setMobile}
            keyboardType="number-pad"
            maxLength={10}
            placeholder="Enter Contact Number"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Enter Password"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Enter Email"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Enter Address"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Shop Image</Text>
          <TouchableOpacity style={styles.fileInput} onPress={() => setShopImageName('shop_image.jpg')}>
            <Feather name="upload" size={18} color={COLORS.textGray} />
            <Text style={styles.fileText}>{shopImageName || 'Choose File'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Logo</Text>
          <TouchableOpacity style={styles.fileInput} onPress={() => setLogoName('logo.png')}>
            <Feather name="upload" size={18} color={COLORS.textGray} />
            <Text style={styles.fileText}>{logoName || 'Choose File'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate('BniRegistrationUnderReviewScreen')}
        >
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BniVendorRegistrationScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { alignItems: 'center', paddingTop: 16, paddingBottom: 8 },
  formContent: { paddingHorizontal: 20, paddingBottom: 40 },
  roleRow: { flexDirection: 'row', marginBottom: 20 },
  roleCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
  },
  roleCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.warningBg,
  },
  roleIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  roleIconBoxActive: { backgroundColor: COLORS.primary },
  roleTitle: {
    fontFamily: FONTS.semibold,
    fontSize: 11,
    color: COLORS.textDark,
  },
  roleTitleActive: { color: COLORS.primary },
  roleSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: 9,
    color: COLORS.textGray,
    marginTop: 2,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.textDark,
    marginBottom: 16,
  },
  inputGroup: { marginBottom: 16 },
  label: {
    fontFamily: FONTS.semibold,
    fontSize: 13,
    color: COLORS.textDark,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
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
  dropdownText: { fontFamily: FONTS.medium, fontSize: 15, color: COLORS.textDark },
  placeholder: { color: COLORS.textLight },
  dropdownMenu: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    marginTop: 4,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dropdownItemText: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textDark },
  fileInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderStyle: 'dashed',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.inputBg,
  },
  fileText: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    color: COLORS.textGray,
    marginTop: 6,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  submitText: { color: COLORS.white, fontFamily: FONTS.bold, fontSize: 15, letterSpacing: 1 },
});
