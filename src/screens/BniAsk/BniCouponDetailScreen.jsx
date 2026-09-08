import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS, FONTS } from './theme';

const BniCouponDetailScreen = ({ navigation, route }) => {
  const coupon = route?.params?.coupon || {
    code: 'YUSREHNDHJSYUJAH',
    title: '50% off on first purchase',
    expiry: '15th Nov 2025, 11:59 PM',
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.banner}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.bannerDiscount}>Get Upto{'\n'}35% Off*</Text>
        <Text style={styles.bannerTitle}>{coupon.title}</Text>
        <Text style={styles.bannerSubtitle}>Get 50% discount on your first purchase with us.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.codeRow}>
          <View>
            <Text style={styles.codeLabel}>Code: Café Coffee Day 35</Text>
            <Text style={styles.code}>{coupon.code}</Text>
          </View>
          <TouchableOpacity style={styles.copyButton}>
            <Feather name="copy" size={14} color={COLORS.primary} />
            <Text style={styles.copyText}>Copy</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.infoLine}>Coupon Type : Percentage Off</Text>
        <Text style={styles.infoLine}>Expires on: {coupon.expiry || '15th Nov 2025, 11:59 PM'}</Text>

        <Text style={styles.sectionTitle}>Terms & Conditions</Text>
        {[
          'Valid only for first purchase.',
          'Valid on all items.',
          'Cannot be combined with other offers.',
          'Maximum discount limit is ₹500.',
          'Offer valid till the expiry date.',
        ].map((term, i) => (
          <View key={i} style={styles.termRow}>
            <View style={styles.bullet} />
            <Text style={styles.termText}>{term}</Text>
          </View>
        ))}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Start Date</Text>
            <Text style={styles.statValue}>01 Nov 2025</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Usage Limit</Text>
            <Text style={styles.statValue}>1 per customer</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Min. Purchase</Text>
            <Text style={styles.statValue}>₹300</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('BniAddNewCouponScreen', { coupon, isEdit: true })}
        >
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BniCouponDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  banner: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: { marginBottom: 16 },
  bannerDiscount: {
    fontFamily: FONTS.bold,
    fontSize: 28,
    color: COLORS.white,
    lineHeight: 32,
  },
  bannerTitle: {
    fontFamily: FONTS.semibold,
    fontSize: 15,
    color: COLORS.white,
    marginTop: 12,
  },
  bannerSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: '#FCD8DE',
    marginTop: 4,
  },
  content: { padding: 20, paddingBottom: 60 },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  codeLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.textGray },
  code: { fontFamily: FONTS.bold, fontSize: 14, color: COLORS.textDark, marginTop: 4 },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  copyText: { fontFamily: FONTS.semibold, fontSize: 12, color: COLORS.primary, marginLeft: 4 },
  infoLine: { fontFamily: FONTS.medium, fontSize: 13, color: COLORS.textDark, marginBottom: 6 },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    color: COLORS.textDark,
    marginTop: 16,
    marginBottom: 10,
  },
  termRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 6,
    marginRight: 8,
  },
  termText: { flex: 1, fontFamily: FONTS.regular, fontSize: 12, color: COLORS.textGray, lineHeight: 18 },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
    alignItems: 'center',
  },
  statLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textGray },
  statValue: { fontFamily: FONTS.semibold, fontSize: 12, color: COLORS.textDark, marginTop: 4, textAlign: 'center' },
  editButton: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: { color: COLORS.white, fontFamily: FONTS.bold, fontSize: 15 },
});
