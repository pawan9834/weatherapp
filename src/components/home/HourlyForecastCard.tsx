import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Skeleton from '../common/Skeleton';
import { getWeatherIcon } from '../../utils/weatherUtils';

interface Props {
  hourlyData?: any[];
  tempUnit: 'C' | 'F';
  timeFormat: '24h' | '12h';
}

const formatTime = (timeStr: string, format: '24h' | '12h') => {
  if (format === '24h') return timeStr;
  const [hour, minute] = timeStr.split(':');
  let h = parseInt(hour, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12; // the hour '0' should be '12'
  return `${h}:${minute} ${ampm}`;
};

const HourlyForecastCard = ({ hourlyData, tempUnit, timeFormat }: Props) => {
  if (!hourlyData) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Hourly forecast</Text>
        <Text style={[styles.conditionSubText, { marginBottom: 20 }]}>Updating...</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
          {[...Array(6)].map((_, index) => (
            <View key={index} style={styles.hourlyItem}>
              <Skeleton width={30} height={14} style={{ marginBottom: 10 }} />
              <Skeleton width={24} height={24} borderRadius={12} style={{ marginBottom: 10 }} />
              <Skeleton width={24} height={15} style={{ marginBottom: 6 }} />
              <Skeleton width={20} height={13} />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Filter out past hours
  const currentHour = new Date().getHours();
  const filteredData = hourlyData.filter((item) => {
    const timePart = item.time.split(" ")[1];
    const itemHour = parseInt(timePart.split(':')[0], 10);
    return itemHour >= currentHour;
  });

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Hourly forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
        {filteredData.map((h, index) => {
          const timePart = h.time.split(" ")[1];
          const displayTime = index === 0 ? "Now" : formatTime(timePart, timeFormat);
          const icon = getWeatherIcon(h.condition.text, '#FFFFFF', 24);
          const tempVal = tempUnit === 'C' ? h.temp_c : h.temp_f;
          
          return (
            <View key={index} style={styles.hourlyItem}>
              <Text style={styles.hourlyTime}>{displayTime}</Text>
              <View style={styles.hourlyIcon}>{icon}</View>
              <Text style={styles.hourlyTemp}>{`${Math.round(tempVal)}°`}</Text>
              <Text style={styles.hourlyHumidity}>{`${h.humidity}%`}</Text>
            </View>
          );
        })}
      </ScrollView>
      
      <View style={styles.moreButton}>
        <Text style={styles.moreButtonText}>More weather details</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#282931',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  conditionSubText: {
    fontSize: 14,
    color: '#D1D5DB',
    fontWeight: '500',
  },
  hourlyScroll: {
    flexDirection: 'row',
  },
  hourlyItem: {
    alignItems: 'center',
    marginRight: 24,
  },
  hourlyTime: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 8,
  },
  hourlyIcon: {
    marginBottom: 8,
  },
  hourlyTemp: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  hourlyHumidity: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  moreButton: {
    backgroundColor: '#9FBFF8',
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  moreButtonText: {
    color: '#16181C',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default HourlyForecastCard;
