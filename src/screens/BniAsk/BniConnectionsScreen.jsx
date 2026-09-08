import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import BniBottomTabs from './components/BniBottomTabs';
import BusinessCard from './components/BusinessCard';
import { COLORS, FONTS } from './theme';
import { SAMPLE_BUSINESSES } from './bniData';

const BniConnectionsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('BniConnections');
  const [subTab, setSubTab] = useState('Ask');
  const [search, setSearch] = useState('');

  const handleTabPress = (key) => {
    setActiveTab(key);
    if (key === 'Home') navigation.navigate('BniVendorHomeScreen');
    if (key === 'MyCoupons') navigation.navigate('BniMyCouponsScreen');
  };

  const filtered = SAMPLE_BUSINESSES.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>BNI ASK</Text>
        <Text style={styles.headerSubtitle}>CONNECT | COLLABORATE | GROW</Text>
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

      <View style={styles.searchContainer}>
        <Feather name="search" size={18} color={COLORS.textGray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search business name, category or location..."
          placeholderTextColor={COLORS.textLight}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.resultsCount}>{filtered.length} Businesses Found</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <BusinessCard business={item} />}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('BniAddBusinessScreen')}
      >
        <Feather name="plus" size={26} color={COLORS.white} />
      </TouchableOpacity>

      <BniBottomTabs active={activeTab} onPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default BniConnectionsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  headerTitle: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.primary },
  headerSubtitle: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.textLight, letterSpacing: 2, marginTop: 2 },
  subTabRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    padding: 4,
    marginBottom: 14,
  },
  subTabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  subTabButtonActive: { backgroundColor: COLORS.primary },
  subTabText: { fontFamily: FONTS.semibold, fontSize: 13, color: COLORS.textGray },
  subTabTextActive: { color: COLORS.white },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textDark,
  },
  resultsCount: {
    fontFamily: FONTS.semibold,
    fontSize: 13,
    color: COLORS.textDark,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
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
