import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import BniLogo from './components/BniLogo';
import { COLORS, FONTS } from './theme';

const BniOtpVerificationScreen = ({ navigation }) => {
  const [otp, setOtp] = useState('');
  const inputRef = useRef(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <BniLogo size="small" />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Enter verification code</Text>
        <Text style={styles.subtitle}>
          A code has been sent to <Text style={styles.phone}>+91 4545454710</Text>
        </Text>

        <TouchableOpacity
          activeOpacity={1}
          style={styles.otpRow}
          onPress={() => inputRef.current?.focus()}
        >
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[styles.otpBox, otp.length === i && styles.otpBoxActive]}>
              <Text style={styles.otpDigit}>{otp[i] || ''}</Text>
            </View>
          ))}
        </TouchableOpacity>

        <TextInput
          ref={inputRef}
          style={styles.hiddenInput}
          value={otp}
          onChangeText={(text) => setOtp(text.replace(/\D/g, '').slice(0, 4))}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
        />

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Don't receive a code? </Text>
          <TouchableOpacity>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={() => navigation.navigate('BniVendorHomeScreen')}
        >
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default BniOtpVerificationScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { alignItems: 'center', paddingBottom: 10 },
  content: { flex: 1, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center' },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.textDark,
    marginTop: 10,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textGray,
    marginTop: 8,
    textAlign: 'center',
  },
  phone: { fontFamily: FONTS.semibold, color: COLORS.textDark },
  otpRow: {
    flexDirection: 'row',
    marginTop: 24,
    marginBottom: 16,
  },
  otpBox: {
    width: 50,
    height: 56,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  otpBoxActive: { borderColor: COLORS.primary },
  otpDigit: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.textDark },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    height: 1,
    width: 1,
  },
  resendRow: { flexDirection: 'row', marginBottom: 20 },
  resendText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textGray },
  resendLink: { fontFamily: FONTS.semibold, fontSize: 13, color: COLORS.primary },
  verifyButton: {
    backgroundColor: COLORS.primary,
    width: '100%',
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyText: { color: COLORS.white, fontFamily: FONTS.bold, fontSize: 16 },
});
