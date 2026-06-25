import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Skeleton from '../common/Skeleton';

interface Props {
  data?: Array<{
    time: string;
    icon: React.ReactNode;
    temp: string;
    humidity: string;
  }>;
}

const HourlyForecastCard = ({ data }: Props) => {
  if (!data) {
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

  const currentHour = new Date().getHours();
  const filteredData = data.filter((item) => {
    const itemHour = parseInt(item.time.split(':')[0], 10);
    return itemHour >= currentHour;
  });

  const formatAMPM = (timeStr: string) => {
    let hour = parseInt(timeStr.split(':')[0], 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    hour = hour ? hour : 12;
    return `${hour} ${ampm}`;
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Hourly forecast</Text>
      <Text style={[styles.conditionSubText, { marginBottom: 20 }]}>Updated now</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
        {filteredData.map((item, index) => (
          <View key={index} style={styles.hourlyItem}>
            <Text style={styles.hourlyTime}>
              {index === 0 ? "Now" : formatAMPM(item.time)}
            </Text>
            <View style={styles.forecastIconContainer}>{item.icon}</View>
            <Text style={styles.hourlyTemp}>{item.temp}</Text>
            <Text style={styles.hourlyHumidity}>{item.humidity}</Text>
          </View>
        ))}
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
    marginBottom: 5,
  },
  conditionSubText: {
    fontSize: 14,
    color: '#D1D5DB',
    fontWeight: '500',
  },
  hourlyScroll: {
    marginBottom: 20,
    marginHorizontal: -10,
  },
  hourlyItem: {
    alignItems: 'center',
    marginHorizontal: 10,
    minWidth: 45,
  },
  hourlyTime: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 10,
  },
  forecastIconContainer: {
    marginBottom: 10,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hourlyTemp: {
    fontSize: 15,
    color: '#D1D5DB',
    fontWeight: '500',
    marginBottom: 6,
  },
  hourlyHumidity: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  moreButton: {
    backgroundColor: '#9FBFF8',
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  moreButtonText: {
    color: '#16181C',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default HourlyForecastCard;
