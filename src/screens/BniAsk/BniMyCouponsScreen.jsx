import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import BniBottomTabs from './components/BniBottomTabs';
import CouponCard from './components/CouponCard';
import { COLORS, FONTS } from './theme';
import { SAMPLE_COUPONS } from './bniData';

const BniMyCouponsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('MyCoupons');

  const handleTabPress = (key) => {
    setActiveTab(key);
    if (key === 'Home') navigation.navigate('BniVendorHomeScreen');
    if (key === 'BniConnections') navigation.navigate('BniConnectionsScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={COLORS.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Coupons</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={SAMPLE_COUPONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CouponCard
            coupon={item}
            onViewMore={() => navigation.navigate('BniCouponDetailScreen', { coupon: item })}
          />
        )}
      />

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

export default BniMyCouponsScreen;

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
  listContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100 },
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
