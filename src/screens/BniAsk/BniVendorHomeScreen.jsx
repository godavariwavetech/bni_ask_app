import React, { useState } from 'react';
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
import BniBottomTabs from './components/BniBottomTabs';
import CouponCard from './components/CouponCard';
import { COLORS, FONTS } from './theme';
import { SAMPLE_COUPONS } from './bniData';

const BniVendorHomeScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Home');

  const handleTabPress = (key) => {
    setActiveTab(key);
    if (key === 'MyCoupons') navigation.navigate('BniMyCouponsScreen');
    if (key === 'BniConnections') navigation.navigate('BniConnectionsScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi Harsha</Text>
          <Text style={styles.subGreeting}>Welcome back to your business</Text>
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Feather name="bell" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.businessCard}>
        <View style={styles.businessIcon}>
          <Feather name="coffee" size={24} color={COLORS.primary} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.businessName}>Bean & Bloom</Text>
          <Text style={styles.businessId}>V12423</Text>
        </View>
        <View style={styles.activeBadge}>
          <Text style={styles.activeBadgeText}>Active</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Today's Activity</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Coupons Redeemed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>₹3,666</Text>
            <Text style={styles.statLabel}>Discount Given</Text>
          </View>
        </View>

        <View style={styles.myCouponsHeader}>
          <View>
            <Text style={styles.sectionTitle}>My Coupons</Text>
            <Text style={styles.activeCouponsCount}>06 Active Coupons</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('BniMyCouponsScreen')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {SAMPLE_COUPONS.map((coupon) => (
          <CouponCard
            key={coupon.id}
            coupon={coupon}
            onViewMore={() => navigation.navigate('BniCouponDetailScreen', { coupon })}
          />
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('BniAddNewCouponScreen')}
      >
        <Feather name="plus" size={26} color={COLORS.white} />
      </TouchableOpacity>

      <BniBottomTabs active={activeTab} onPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default BniVendorHomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  greeting: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.white },
  subGreeting: { fontFamily: FONTS.regular, fontSize: 12, color: '#FCD8DE', marginTop: 2 },
  bellButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 14,
    padding: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  businessIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.warningBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessName: { fontFamily: FONTS.bold, fontSize: 15, color: COLORS.textDark },
  businessId: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.textGray, marginTop: 2 },
  activeBadge: {
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: { fontFamily: FONTS.semibold, fontSize: 11, color: COLORS.success },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 },
  sectionTitle: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.textDark },
  statsRow: { flexDirection: 'row', marginTop: 12, marginBottom: 24 },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
  },
  statValue: { fontFamily: FONTS.bold, fontSize: 22, color: COLORS.primary },
  statLabel: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.textGray, marginTop: 4, textAlign: 'center' },
  myCouponsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  activeCouponsCount: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.textGray, marginTop: 2 },
  viewAll: { fontFamily: FONTS.semibold, fontSize: 12, color: COLORS.primary },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
});
