import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, Dimensions, TextInput, TouchableOpacity, Modal, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlusCircle, Settings, Clock, Search, X } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CityWeatherView from '../components/home/CityWeatherView';

const { width, height } = Dimensions.get('window');

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedCities, setSavedCities] = useState<string[]>(['GPS']);

  // Settings State
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [speedUnit, setSpeedUnit] = useState<'km/h' | 'mph'>('km/h');
  const [timeFormat, setTimeFormat] = useState<'24h' | '12h'>('24h');

  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const stored = await AsyncStorage.getItem('@saved_cities');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.length > 0) {
            setSavedCities(parsed);
          }
        }
      } catch (e) {
        console.error('Failed to load saved cities', e);
      }
    };
    loadCities();
  }, []);

  const saveCities = async (cities: string[]) => {
    try {
      await AsyncStorage.setItem('@saved_cities', JSON.stringify(cities));
    } catch (e) {
      console.error('Failed to save cities', e);
    }
  };

  const handleSearch = () => {
    const query = searchQuery.trim();
    if (!query) return;

    // Check if it already exists (case insensitive)
    const existingIndex = savedCities.findIndex(c => c.toLowerCase() === query.toLowerCase());

    if (existingIndex !== -1) {
      // Scroll to existing
      scrollViewRef.current?.scrollTo({ x: existingIndex * width, animated: true });
    } else {
      // Add new city
      const newCities = [...savedCities, query];
      setSavedCities(newCities);
      saveCities(newCities);

      // Scroll to the new city (which is at the end) after a short delay to allow render
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ x: (newCities.length - 1) * width, animated: true });
      }, 100);
    }

    setSearchQuery('');
  };

  const handleDeleteCity = (queryToDelete: string) => {
    if (queryToDelete === 'GPS') return;
    const newCities = savedCities.filter(c => c !== queryToDelete);
    setSavedCities(newCities);
    saveCities(newCities);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#16181C" />

      {/* Floating Header UI (Always on top of the swiper) */}
      <SafeAreaView edges={['top']} style={styles.floatingHeader}>
        <View style={styles.headerIcons}>
          <TouchableOpacity><PlusCircle color="#FFFFFF" size={24} /></TouchableOpacity>
          <TouchableOpacity onPress={() => setIsSettingsVisible(true)}>
            <Settings color="#FFFFFF" size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a city to add..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch} style={styles.searchIconContainer}>
            <Search color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Horizontal Swiper for Cities */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.swiperContainer}
      >
        {savedCities.map((city, index) => (
          <CityWeatherView
            key={`${city}-${index}`}
            cityQuery={city}
            tempUnit={tempUnit}
            speedUnit={speedUnit}
            timeFormat={timeFormat}
            onDelete={handleDeleteCity}
          />
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      <View style={styles.paginationContainer}>
        {savedCities.map((_, i) => (
          <View key={i} style={styles.paginationDot} />
        ))}
      </View>

      {/* Settings Modal */}
      <Modal
        visible={isSettingsVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsSettingsVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Settings</Text>
              <TouchableOpacity onPress={() => setIsSettingsVisible(false)}>
                <X color="#FFFFFF" size={24} />
              </TouchableOpacity>
            </View>

            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Temperature Unit</Text>
              <View style={styles.toggleGroup}>
                <TouchableOpacity
                  style={[styles.toggleBtn, tempUnit === 'C' && styles.toggleBtnActive]}
                  onPress={() => setTempUnit('C')}
                >
                  <Text style={[styles.toggleBtnText, tempUnit === 'C' && styles.toggleBtnTextActive]}>°C</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggleBtn, tempUnit === 'F' && styles.toggleBtnActive]}
                  onPress={() => setTempUnit('F')}
                >
                  <Text style={[styles.toggleBtnText, tempUnit === 'F' && styles.toggleBtnTextActive]}>°F</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Wind Speed</Text>
              <View style={styles.toggleGroup}>
                <TouchableOpacity
                  style={[styles.toggleBtn, speedUnit === 'km/h' && styles.toggleBtnActive]}
                  onPress={() => setSpeedUnit('km/h')}
                >
                  <Text style={[styles.toggleBtnText, speedUnit === 'km/h' && styles.toggleBtnTextActive]}>km/h</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggleBtn, speedUnit === 'mph' && styles.toggleBtnActive]}
                  onPress={() => setSpeedUnit('mph')}
                >
                  <Text style={[styles.toggleBtnText, speedUnit === 'mph' && styles.toggleBtnTextActive]}>mph</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Time Format</Text>
              <View style={styles.toggleGroup}>
                <TouchableOpacity
                  style={[styles.toggleBtn, timeFormat === '12h' && styles.toggleBtnActive]}
                  onPress={() => setTimeFormat('12h')}
                >
                  <Text style={[styles.toggleBtnText, timeFormat === '12h' && styles.toggleBtnTextActive]}>12h</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggleBtn, timeFormat === '24h' && styles.toggleBtnActive]}
                  onPress={() => setTimeFormat('24h')}
                >
                  <Text style={[styles.toggleBtnText, timeFormat === '24h' && styles.toggleBtnTextActive]}>24h</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </View>
      </Modal>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16181C',
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: 'rgba(22, 24, 28, 0.95)',
    paddingBottom: 15,
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
    gap: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    padding: 0,
  },
  searchIconContainer: {
    marginLeft: 10,
  },
  swiperContainer: {
    flex: 1,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
  },

  /* Modal Styles */
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#282931',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: '#16181C',
    borderRadius: 12,
    padding: 4,
  },
  toggleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  toggleBtnActive: {
    backgroundColor: '#3B82F6',
  },
  toggleBtnText: {
    color: '#94A3B8',
    fontWeight: '600',
    fontSize: 14,
  },
  toggleBtnTextActive: {
    color: '#FFFFFF',
  },
});

export default HomeScreen;
