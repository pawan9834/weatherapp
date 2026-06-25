import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Leaf, Sun, Droplets, Droplet, Wind, Gauge } from 'lucide-react-native';
import Skeleton from '../common/Skeleton';

interface ConditionItemProps {
  icon: React.ReactNode;
  title: string;
  value?: string;
  valueColor?: string;
  isLoading?: boolean;
}

const ConditionItem = ({ icon, title, value, valueColor = '#FFFFFF', isLoading = false }: ConditionItemProps) => (
  <View style={styles.conditionItem}>
    <View style={styles.iconContainer}>
      {icon}
    </View>
    <View style={styles.conditionTextContainer}>
      <Text style={styles.conditionTitle}>{title}</Text>
      {isLoading ? (
        <Skeleton width={60} height={16} borderRadius={4} style={{ marginTop: 4 }} />
      ) : (
        <Text style={[styles.conditionValue, { color: valueColor }]}>{value}</Text>
      )}
    </View>
  </View>
);

interface Props {
  currentData?: any;
  speedUnit: 'km/h' | 'mph';
}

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

const CurrentConditionsCard = ({ currentData, speedUnit }: Props) => {
  if (!currentData) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current conditions</Text>
        <View style={styles.gridContainer}>
          <ConditionItem icon={<Leaf color="#94A3B8" size={20} />} title="AQI" isLoading />
          <ConditionItem icon={<Sun color="#94A3B8" size={20} />} title="UV index" isLoading />
          <ConditionItem icon={<Droplets color="#94A3B8" size={20} />} title="Precipitation" isLoading />
          <ConditionItem icon={<Droplet color="#94A3B8" size={20} />} title="Humidity" isLoading />
          <ConditionItem icon={<Wind color="#94A3B8" size={20} />} title="Wind" isLoading />
          <ConditionItem icon={<Gauge color="#94A3B8" size={20} />} title="Pressure" isLoading />
        </View>
      </View>
    );
  }

  const aqiIndex = currentData.air_quality ? currentData.air_quality['us-epa-index'] : 1;
  const aqi = getAqiDetails(aqiIndex);
  const uvValue = String(currentData.uv);
  const uvColor = currentData.uv > 5 ? "#F87171" : "#4CAF50";
  const precip = `${currentData.precip_mm} mm`;
  const humidity = `${currentData.humidity}%`;
  
  const windValue = speedUnit === 'km/h' ? currentData.wind_kph : currentData.wind_mph;
  const wind = `${currentData.wind_dir} ${windValue} ${speedUnit}`;
  
  const pressure = `${currentData.pressure_mb} mb`;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Current conditions</Text>
      <View style={styles.gridContainer}>
        <ConditionItem icon={<Leaf color="#FFFFFF" size={20} />} title="AQI" value={aqi.value} valueColor={aqi.color} />
        <ConditionItem icon={<Sun color="#FFFFFF" size={20} />} title="UV index" value={uvValue} valueColor={uvColor} />
        <ConditionItem icon={<Droplets color="#FFFFFF" size={20} />} title="Precipitation" value={precip} />
        <ConditionItem icon={<Droplet color="#FFFFFF" size={20} />} title="Humidity" value={humidity} />
        <ConditionItem icon={<Wind color="#FFFFFF" size={20} />} title="Wind" value={wind} />
        <ConditionItem icon={<Gauge color="#FFFFFF" size={20} />} title="Pressure" value={pressure} />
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  conditionItem: {
    width: '48%',
    backgroundColor: '#1E1F24',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  iconContainer: {
    width: 28,
    alignItems: 'center',
    marginRight: 8,
  },
  conditionTextContainer: {
    flex: 1,
  },
  conditionTitle: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 2,
  },
  conditionValue: {
    fontSize: 13,
    fontWeight: '400',
  },
});

export default CurrentConditionsCard;
