import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';

const BniLogo = ({ size = 'large' }) => {
  const isLarge = size === 'large';
  return (
    <View style={styles.container}>
      <Text style={[styles.bni, isLarge ? styles.bniLarge : styles.bniSmall]}>BNI</Text>
      <Text style={[styles.ask, isLarge ? styles.askLarge : styles.askSmall]}>ASK</Text>
      <Text style={styles.exclusive}>EXCLUSIVE</Text>
      <Text style={styles.tagline}>By City Coupons</Text>
    </View>
  );
};

export default BniLogo;

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  bni: {
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    letterSpacing: 1,
  },
  bniLarge: { fontSize: 40 },
  bniSmall: { fontSize: 28 },
  ask: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryDark,
    marginTop: -6,
    letterSpacing: 4,
  },
  askLarge: { fontSize: 22 },
  askSmall: { fontSize: 16 },
  exclusive: {
    fontFamily: FONTS.semibold,
    fontSize: 10,
    color: COLORS.textGray,
    letterSpacing: 2,
    marginTop: 4,
  },
  tagline: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },
});
