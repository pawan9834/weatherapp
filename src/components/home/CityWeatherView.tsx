import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, PermissionsAndroid, Platform, Dimensions, TouchableOpacity, Alert } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import CurrentConditionsCard from './CurrentConditionsCard';
import HourlyForecastCard from './HourlyForecastCard';
import SixDayForecastCard from './SixDayForecastCard';
import ActivitiesCard from './ActivitiesCard';
import AllergiesCard from './AllergiesCard';
import WeatherBackground from './WeatherBackground';
import Skeleton from '../common/Skeleton';
import { fetchWeatherForecast } from '../../services/weatherApi';

const { width } = Dimensions.get('window');

interface Props {
  cityQuery: string;
  tempUnit: 'C' | 'F';
  speedUnit: 'km/h' | 'mph';
  timeFormat: '24h' | '12h';
  onDelete?: (query: string) => void;
}

const CityWeatherView = ({ cityQuery, tempUnit, speedUnit, timeFormat, onDelete }: Props) => {
  const [weatherData, setWeatherData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actualQuery, setActualQuery] = useState(cityQuery === 'GPS' ? '' : cityQuery);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      Geolocation.requestAuthorization();
      return true;
    }
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Access Required',
          message: 'This app needs to access your location to show local weather',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const fetchWeather = async (queryToFetch: string, isRefresh = false) => {
    if (!isRefresh) setIsLoading(true);
    try {
      const data = await fetchWeatherForecast(queryToFetch);
      if (data && data.current) {
        setWeatherData(data);
      } else {
        setWeatherData(null);
      }
    } catch (error) {
      console.error("Error fetching weather for " + queryToFetch, error);
      setWeatherData(null);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const initWeather = async () => {
      if (cityQuery === 'GPS' && !actualQuery) {
        setIsLoading(true);
        const hasPermission = await requestLocationPermission();
        if (hasPermission) {
          Geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords;
              const coords = `${latitude},${longitude}`;
              setActualQuery(coords);
              fetchWeather(coords);
            },
            (error) => {
              console.log("Geolocation error:", error.message);
              setActualQuery('Chopda');
              fetchWeather('Chopda');
            },
            { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 }
          );
        } else {
          setActualQuery('Chopda');
          fetchWeather('Chopda');
        }
      } else {
        fetchWeather(actualQuery || cityQuery);
      }
    };
    initWeather();
  }, [cityQuery]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchWeather(actualQuery || cityQuery, true);
  }, [actualQuery, cityQuery]);

  const handleLongPress = () => {
    if (cityQuery === 'GPS') {
      Alert.alert("GPS Location", "This is your current location. It cannot be deleted.");
      return;
    }
    Alert.alert(
      "Remove City",
      "Are you sure you want to remove this city from your saved list?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Remove", style: "destructive", onPress: () => onDelete && onDelete(cityQuery) }
      ]
    );
  };

  const liveCityName = weatherData ? `${weatherData.location.name}, ${weatherData.location.country}` : '';
  const realTimeTemp = weatherData ? (tempUnit === 'C' ? weatherData.current.temp_c : weatherData.current.temp_f) : null;
  const realTimeCondition = weatherData?.current?.condition?.text || '';
  const liveFeelsLike = weatherData ? (tempUnit === 'C' ? weatherData.current.feelslike_c : weatherData.current.feelslike_f) : null;
  const liveAqiIndex = weatherData?.current?.air_quality ? weatherData.current.air_quality['us-epa-index'] : 1;

  const hourlyForecast = weatherData?.forecast?.forecastday?.[0]?.hour;
  const sixDayForecast = weatherData?.forecast?.forecastday;

  return (
    <View style={styles.container}>
      <WeatherBackground condition={realTimeCondition || ""} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FFFFFF" />
        }
      >
        {/* Empty space to account for fixed header in HomeScreen */}
        <View style={{ height: 160 }} />

        {/* City Title */}
        <TouchableOpacity onLongPress={handleLongPress} activeOpacity={0.8} style={styles.cityContainer}>
          {isLoading && !weatherData ? (
            <Skeleton width={200} height={38} borderRadius={8} />
          ) : (
            <Text style={styles.cityText}>{liveCityName || "N/A"}</Text>
          )}
        </TouchableOpacity>

        {/* Main Temperature Section */}
        <TouchableOpacity onLongPress={handleLongPress} activeOpacity={0.8} style={styles.mainTempContainer}>
          {realTimeTemp !== null && (!isLoading || weatherData) ? (
            <Text style={styles.mainTempText}>
              {Math.round(realTimeTemp)}°
              <Text style={styles.mainTempUnit}>{tempUnit}</Text>
            </Text>
          ) : (
            <Skeleton width={120} height={84} borderRadius={16} style={{ marginRight: 5 }} />
          )}
          <View style={styles.verticalDivider} />
          <View style={styles.mainTempDetails}>
            {realTimeCondition && (!isLoading || weatherData) ? (
              <>
                <Text style={styles.conditionMainText}>{realTimeCondition}</Text>
                <Text style={styles.conditionSubText}>
                  {liveFeelsLike !== null ? `Feels like ${Math.round(liveFeelsLike)}°${tempUnit}` : ""}
                </Text>
              </>
            ) : (
              <>
                <Skeleton width={100} height={20} style={{ marginBottom: 8 }} />
                <Skeleton width={80} height={16} />
              </>
            )}
          </View>
        </TouchableOpacity>

        <CurrentConditionsCard currentData={weatherData?.current} speedUnit={speedUnit} />
        <HourlyForecastCard hourlyData={hourlyForecast} tempUnit={tempUnit} timeFormat={timeFormat} />
        <SixDayForecastCard forecastData={sixDayForecast} tempUnit={tempUnit} />
        <ActivitiesCard tempC={weatherData?.current?.temp_c} condition={realTimeCondition} aqiIndex={liveAqiIndex} />
        <AllergiesCard data={undefined} />

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  cityContainer: {
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  cityText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  mainTempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  mainTempText: {
    fontSize: 84,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: -3,
    marginRight: 5,
  },
  mainTempUnit: {
    fontSize: 48,
    fontWeight: '400',
    letterSpacing: 0,
  },
  verticalDivider: {
    width: 1,
    height: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 15,
  },
  mainTempDetails: {
    flex: 1,
  },
  conditionMainText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  conditionSubText: {
    fontSize: 14,
    color: '#D1D5DB',
    fontWeight: '500',
  },
});

export default CityWeatherView;
