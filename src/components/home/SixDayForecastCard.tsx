import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Skeleton from '../common/Skeleton';
import { getWeatherIcon } from '../../utils/weatherUtils';

interface Props {
  forecastData?: any[];
  tempUnit: 'C' | 'F';
}

const SixDayForecastCard = ({ forecastData, tempUnit }: Props) => {
  if (!forecastData) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitleUppercase}>6-DAY FORECAST</Text>
        <View style={styles.forecastRowContainer}>
          {[...Array(6)].map((_, index) => (
            <View key={index} style={styles.forecastDayCol}>
              <Skeleton width={30} height={14} style={{ marginBottom: 10 }} />
              <Skeleton width={24} height={24} borderRadius={12} style={{ marginBottom: 10 }} />
              <Skeleton width={24} height={15} style={{ marginBottom: 6 }} />
              <Skeleton width={20} height={13} />
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitleUppercase}>6-DAY FORECAST</Text>
      <View style={styles.forecastRowContainer}>
        {forecastData.map((d, index) => {
          const dateObj = new Date(d.date_epoch * 1000);
          const dayStr = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
          const icon = getWeatherIcon(d.day.condition.text, '#FFFFFF', 24);
          
          const maxTemp = tempUnit === 'C' ? d.day.maxtemp_c : d.day.maxtemp_f;
          const minTemp = tempUnit === 'C' ? d.day.mintemp_c : d.day.mintemp_f;

          return (
            <View key={index} style={styles.forecastDayCol}>
              <Text style={styles.forecastDayText}>{dayStr}</Text>
              <View style={styles.forecastIcon}>{icon}</View>
              <Text style={styles.forecastHigh}>{`${Math.round(maxTemp)}°`}</Text>
              <Text style={styles.forecastLow}>{`${Math.round(minTemp)}°`}</Text>
            </View>
          );
        })}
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
  cardTitleUppercase: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 20,
  },
  forecastRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forecastDayCol: {
    alignItems: 'center',
  },
  forecastDayText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 8,
  },
  forecastIcon: {
    marginBottom: 8,
  },
  forecastHigh: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  forecastLow: {
    fontSize: 14,
    fontWeight: '500',
    color: '#94A3B8',
  },
});

export default SixDayForecastCard;
