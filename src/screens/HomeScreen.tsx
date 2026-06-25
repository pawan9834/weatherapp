import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView, Dimensions, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CloudRain, CloudLightning, Snowflake, Cloud, Sun, Haze, CloudSun, PlusCircle, Settings, Clock, Search } from 'lucide-react-native';

import CurrentConditionsCard from '../components/home/CurrentConditionsCard';
import HourlyForecastCard from '../components/home/HourlyForecastCard';
import SixDayForecastCard from '../components/home/SixDayForecastCard';
import ActivitiesCard from '../components/home/ActivitiesCard';
import AllergiesCard from '../components/home/AllergiesCard';
import WeatherBackground from '../components/home/WeatherBackground';
import Skeleton from '../components/common/Skeleton';
import { fetchWeatherForecast } from '../services/weatherApi';

const { width } = Dimensions.get('window');

const getWeatherIcon = (text: string, color: string = '#FFFFFF', size: number = 24) => {
  const t = text.toLowerCase();
  if (t.includes('rain') || t.includes('drizzle')) return <CloudRain color={color} size={size} />;
  if (t.includes('thunder') || t.includes('lightning')) return <CloudLightning color={color} size={size} />;
  if (t.includes('snow') || t.includes('ice') || t.includes('blizzard')) return <Snowflake color={color} size={size} />;
  if (t.includes('cloud') || t.includes('overcast')) return <Cloud color={color} size={size} />;
  if (t.includes('clear') || t.includes('sunny')) return <Sun color={color} size={size} />;
  if (t.includes('fog') || t.includes('mist')) return <Haze color={color} size={size} />;
  return <CloudSun color={color} size={size} />;
};

const getAqiDetails = (index: number) => {
  switch (index) {
    case 1: return { value: "Good", color: "#4CAF50" };
    case 2: return { value: "Moderate", color: "#FF9800" };
    case 3: return { value: "Unhealthy (SG)", color: "#FF5722" };
    case 4: return { value: "Unhealthy", color: "#F44336" };
    case 5: return { value: "Very Unhealthy", color: "#9C27B0" };
    case 6: return { value: "Hazardous", color: "#880E4F" };
    default: return { value: "Unknown", color: "#94A3B8" };
  }
};

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');

  const [realTimeTemp, setRealTimeTemp] = useState<number | null>(null);
  const [realTimeCondition, setRealTimeCondition] = useState<string>('');
  const [liveCityName, setLiveCityName] = useState<string>('');
  const [liveFeelsLike, setLiveFeelsLike] = useState<number | null>(null);
  const [liveCurrentConditions, setLiveCurrentConditions] = useState<any>(null);
  const [liveAqiIndex, setLiveAqiIndex] = useState<number | undefined>(undefined);
  const [liveHourlyForecast, setLiveHourlyForecast] = useState<any[] | undefined>(undefined);
  const [liveSixDayForecast, setLiveSixDayForecast] = useState<any[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setIsLoading(true);
      const query = submittedQuery || 'Chopda';
      try {
        const data = await fetchWeatherForecast(query);

        if (data && data.current) {
          setRealTimeTemp(data.current.temp_c);
          setRealTimeCondition(data.current.condition.text);
          setLiveCityName(`${data.location.name}, ${data.location.country}`);
          setLiveFeelsLike(data.current.feelslike_c);

          const aqiIndex = data.current.air_quality ? data.current.air_quality['us-epa-index'] : 1;
          setLiveAqiIndex(aqiIndex);
          
          // Map the live API data into our CurrentConditions object structure
          setLiveCurrentConditions({
            aqi: getAqiDetails(aqiIndex),
            uvIndex: {
              value: String(data.current.uv),
              color: data.current.uv > 5 ? "#F87171" : "#4CAF50"
            },
            precipitation: `${data.current.precip_mm} mm`,
            humidity: `${data.current.humidity}%`,
            wind: `${data.current.wind_dir} ${data.current.wind_kph}km/h`,
            pressure: `${data.current.pressure_mb} mb`
          });

          if (data.forecast && data.forecast.forecastday) {
            const hourlyData = data.forecast.forecastday[0].hour.map((h: any) => {
              const timePart = h.time.split(" ")[1];
              return {
                time: timePart,
                icon: getWeatherIcon(h.condition.text, '#FFFFFF', 24),
                temp: `${Math.round(h.temp_c)}°`,
                humidity: `${h.humidity}%`
              };
            });
            setLiveHourlyForecast(hourlyData);

            const sixDayData = data.forecast.forecastday.map((d: any) => {
              const dateObj = new Date(d.date_epoch * 1000);
              const dayStr = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
              return {
                day: dayStr,
                icon: getWeatherIcon(d.day.condition.text, '#FFFFFF', 24),
                high: `${Math.round(d.day.maxtemp_c)}°`,
                low: `${Math.round(d.day.mintemp_c)}°`
              };
            });
            setLiveSixDayForecast(sixDayData);
          } else {
            setLiveHourlyForecast(undefined);
            setLiveSixDayForecast(undefined);
          }
        } else {
          setRealTimeTemp(null);
          setRealTimeCondition('');
          setLiveCityName('');
          setLiveFeelsLike(null);
          setLiveCurrentConditions(null);
          setLiveHourlyForecast(undefined);
          setLiveSixDayForecast(undefined);
          setLiveAqiIndex(undefined);
        }
      } catch (error) {
        console.error("Error fetching weather:", error);
        setRealTimeTemp(null);
        setRealTimeCondition('');
        setLiveCityName('');
        setLiveFeelsLike(null);
        setLiveCurrentConditions(null);
        setLiveHourlyForecast(undefined);
        setLiveSixDayForecast(undefined);
        setLiveAqiIndex(undefined);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [submittedQuery]);

  const handleSearch = () => {
    setSubmittedQuery(searchQuery);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#16181C" />

      <WeatherBackground condition={realTimeCondition || ""} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Top Header Icons */}
        <View style={styles.headerIcons}>
          <TouchableOpacity><PlusCircle color="#FFFFFF" size={24} /></TouchableOpacity>
          <TouchableOpacity><Settings color="#FFFFFF" size={24} /></TouchableOpacity>
          <TouchableOpacity><Clock color="#FFFFFF" size={24} /></TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a city..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch} style={styles.searchIconContainer}>
            <Search color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
        {/* City Title */}
        <View style={styles.cityContainer}>
          {isLoading ? (
            <Skeleton width={200} height={38} borderRadius={8} />
          ) : (
            <Text style={styles.cityText}>
              {liveCityName || "N/A"}
            </Text>
          )}
        </View>

        {/* Main Temperature Section */}
        <View style={styles.mainTempContainer}>
          {realTimeTemp !== null && !isLoading ? (
            <Text style={styles.mainTempText}>
              {`${Math.round(realTimeTemp)}°`}
            </Text>
          ) : (
            <Skeleton width={120} height={84} borderRadius={16} style={{ marginRight: 5 }} />
          )}
          <View style={styles.verticalDivider} />
          <View style={styles.mainTempDetails}>
            {realTimeCondition && !isLoading ? (
              <>
                <Text style={styles.conditionMainText}>
                  {realTimeCondition}
                </Text>
                <Text style={styles.conditionSubText}>
                  {liveFeelsLike !== null ? `Feels like ${Math.round(liveFeelsLike)}°` : ""}
                </Text>
              </>
            ) : (
              <>
                <Skeleton width={100} height={20} style={{ marginBottom: 8 }} />
                <Skeleton width={80} height={16} />
              </>
            )}
          </View>
        </View>

        <CurrentConditionsCard data={liveCurrentConditions} />
        <HourlyForecastCard data={liveHourlyForecast} />
        <SixDayForecastCard data={liveSixDayForecast} />
        <ActivitiesCard tempC={realTimeTemp} condition={realTimeCondition} aqiIndex={liveAqiIndex} />
        <AllergiesCard data={undefined} />

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16181C', // Very dark blue/grey
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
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
  scrollContent: {
    paddingBottom: 40,
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
    gap: 20,
  },
  cityContainer: {
    paddingHorizontal: 24,
    marginTop: 50,
    marginBottom: 50,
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

export default HomeScreen;
