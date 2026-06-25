import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Skeleton from '../common/Skeleton';

interface Props {
  data?: Array<{
    day: string;
    icon: React.ReactNode;
    high: string;
    low: string;
  }>;
}

const SixDayForecastCard = ({ data }: Props) => {
  if (!data) {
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
        {data.map((item, index) => (
          <View key={index} style={styles.forecastDayCol}>
            <Text style={styles.forecastDayName}>{item.day}</Text>
            <View style={styles.forecastIconContainer}>{item.icon}</View>
            <Text style={styles.forecastTempHigh}>{item.high}</Text>
            <Text style={styles.forecastTempLow}>{item.low}</Text>
          </View>
        ))}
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
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  forecastRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forecastDayCol: {
    alignItems: 'center',
  },
  forecastDayName: {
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
  forecastTempHigh: {
    fontSize: 15,
    color: '#D1D5DB',
    fontWeight: '500',
    marginBottom: 6,
  },
  forecastTempLow: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: '500',
  },
});

export default SixDayForecastCard;
