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
import { COLORS, FONTS } from './theme';

const BniAddNewCouponScreen = ({ navigation, route }) => {
  const isEdit = route?.params?.isEdit;

  const [title, setTitle] = useState(isEdit ? '50% OFF on First Purchase' : '');
  const [imageName, setImageName] = useState('');
  const [description, setDescription] = useState(
    isEdit ? 'Get 50% discount on your first purchase with us' : ''
  );
  const [offerType, setOfferType] = useState('Percentage Off');
  const [couponCode, setCouponCode] = useState(isEdit ? 'YUSREHNDHJSYUJAH' : '');
  const [startDate, setStartDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [usageLimit, setUsageLimit] = useState(isEdit ? '500' : '');
  const [perCustomer, setPerCustomer] = useState(isEdit ? '1 time' : '');
  const [minPurchase, setMinPurchase] = useState(isEdit ? '100' : '');
  const [maxDiscount, setMaxDiscount] = useState(isEdit ? '500' : '');

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 16; i++) code += chars[Math.floor(Math.random() * chars.length)];
    setCouponCode(code);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={COLORS.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEdit ? 'Edit Coupon' : 'Add New Coupon'}</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.formContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Coupon Details</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Coupon Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="50% OFF on First Purchase"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Coupon Image</Text>
          <TouchableOpacity style={styles.fileInput} onPress={() => setImageName('coupon_image.jpg')}>
            <Feather name="upload" size={18} color={COLORS.textGray} />
            <Text style={styles.fileText}>{imageName || 'Choose File'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Coupon Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Get 50% discount on your first purchase with us"
            placeholderTextColor={COLORS.textLight}
            multiline
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Offer Type</Text>
          <View style={styles.dropdownInput}>
            <Text style={styles.dropdownText}>{offerType}</Text>
            <Feather name="chevron-down" size={18} color={COLORS.textGray} />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Coupon Code</Text>
          <View style={styles.codeRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={couponCode}
              onChangeText={setCouponCode}
              placeholder="YUSREHNDHJSYUJAH"
              placeholderTextColor={COLORS.textLight}
            />
            <TouchableOpacity style={styles.generateButton} onPress={generateCode}>
              <Text style={styles.generateText}>Generate</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Validity</Text>
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Start Date</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={[styles.dropdownText, !startDate && styles.placeholder]}>
                {startDate || 'Start Date'}
              </Text>
              <Feather name="calendar" size={16} color={COLORS.textGray} />
            </TouchableOpacity>
          </View>
          <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Expiry Date</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={[styles.dropdownText, !expiryDate && styles.placeholder]}>
                {expiryDate || 'Expiry Date'}
              </Text>
              <Feather name="calendar" size={16} color={COLORS.textGray} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Usage Rules</Text>
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Usage Limit</Text>
            <TextInput
              style={styles.input}
              value={usageLimit}
              onChangeText={setUsageLimit}
              keyboardType="number-pad"
              placeholder="500"
              placeholderTextColor={COLORS.textLight}
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Per Customer</Text>
            <TextInput
              style={styles.input}
              value={perCustomer}
              onChangeText={setPerCustomer}
              placeholder="1 time"
              placeholderTextColor={COLORS.textLight}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Minimum Purchase</Text>
          <TextInput
            style={styles.input}
            value={minPurchase}
            onChangeText={setMinPurchase}
            keyboardType="number-pad"
            placeholder="₹100"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Maximum Discount</Text>
          <TextInput
            style={styles.input}
            value={maxDiscount}
            onChangeText={setMaxDiscount}
            keyboardType="number-pad"
            placeholder="₹500"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate('BniMyCouponsScreen')}
        >
          <Text style={styles.submitText}>{isEdit ? 'Save Changes' : 'Add Coupon'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BniAddNewCouponScreen;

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
  headerTitle: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.textDark },
  formContent: { padding: 20, paddingBottom: 60 },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    color: COLORS.textDark,
    marginBottom: 14,
    marginTop: 6,
  },
  row: { flexDirection: 'row' },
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
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textDark,
    backgroundColor: COLORS.inputBg,
  },
  textArea: { height: 80, textAlignVertical: 'top' },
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
  dateInput: {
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
  dropdownText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.textDark },
  placeholder: { color: COLORS.textLight },
  fileInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.inputBg,
  },
  fileText: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.textGray, marginTop: 6 },
  codeRow: { flexDirection: 'row', alignItems: 'center' },
  generateButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginLeft: 8,
  },
  generateText: { fontFamily: FONTS.semibold, fontSize: 12, color: COLORS.white },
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
