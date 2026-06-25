import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChevronDown, Activity, Footprints } from 'lucide-react-native';
import Skeleton from '../common/Skeleton';

interface Props {
  tempC?: number | null;
  condition?: string;
  aqiIndex?: number;
}

const ActivitiesCard = ({ tempC, condition, aqiIndex }: Props) => {
  if (tempC === undefined || tempC === null || !condition || aqiIndex === undefined) {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Activities</Text>
          <ChevronDown color="#FFFFFF" size={20} />
        </View>
        <View style={styles.gridContainer}>
          <View style={styles.activityItem}>
            <View style={styles.activityIconContainer}>
              <Activity color="#94A3B8" size={24} />
            </View>
            <View>
              <Text style={styles.activityTitle}>Running</Text>
              <Skeleton width={60} height={13} style={{ marginTop: 2 }} />
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={styles.activityIconContainer}>
              <Footprints color="#94A3B8" size={24} />
            </View>
            <View>
              <Text style={styles.activityTitle}>Jogging</Text>
              <Skeleton width={60} height={13} style={{ marginTop: 2 }} />
            </View>
          </View>
        </View>
      </View>
    );
  }

  const isRaining = condition.toLowerCase().includes('rain') || condition.toLowerCase().includes('drizzle');
  
  let status = "Excellent";
  let color = "#4CAF50";

  if (isRaining) {
    status = "Poor (Rain)";
    color = "#F87171";
  } else if (aqiIndex >= 4) {
    status = "Poor (AQI)";
    color = "#F87171";
  } else if (tempC > 32) {
    status = "Fair (Hot)";
    color = "#FBBF24";
  } else if (tempC < 10) {
    status = "Fair (Cold)";
    color = "#FBBF24";
  }

  const data = {
    running: { status, color },
    jogging: { status, color }
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Activities</Text>
        <ChevronDown color="#FFFFFF" size={20} />
      </View>
      <View style={styles.gridContainer}>
        <View style={styles.activityItem}>
          <View style={styles.activityIconContainer}>
            <Activity color="#FFFFFF" size={24} />
          </View>
          <View>
            <Text style={styles.activityTitle}>Running</Text>
            <Text style={[styles.activityStatus, { color: data.running.color }]}>{data.running.status}</Text>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View style={styles.activityIconContainer}>
            <Footprints color="#FFFFFF" size={24} />
          </View>
          <View>
            <Text style={styles.activityTitle}>Jogging</Text>
            <Text style={[styles.activityStatus, { color: data.jogging.color }]}>{data.jogging.status}</Text>
          </View>
        </View>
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
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  activityItem: {
    width: '48%',
    backgroundColor: '#1E1F24',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIconContainer: {
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 2,
  },
  activityStatus: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default ActivitiesCard;
