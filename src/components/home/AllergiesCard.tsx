import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Wind } from 'lucide-react-native';
import Skeleton from '../common/Skeleton';

interface Props {
  data?: {
    dust: { status: string; color: string };
  };
}

const AllergiesCard = ({ data }: Props) => {
  if (!data) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Allergies</Text>
        <View style={styles.allergyItem}>
          <View style={styles.allergyIconContainer}>
            <Wind color="#94A3B8" size={24} />
          </View>
          <View>
            <Text style={styles.activityTitle}>Dust and dander</Text>
            <Skeleton width={80} height={13} style={{ marginTop: 2 }} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Allergies</Text>
      <View style={styles.allergyItem}>
        <View style={styles.allergyIconContainer}>
          <Wind color="#FFFFFF" size={24} />
        </View>
        <View>
          <Text style={styles.activityTitle}>Dust and dander</Text>
          <Text style={[styles.activityStatus, { color: data.dust.color }]}>{data.dust.status}</Text>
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  allergyItem: {
    backgroundColor: '#1E1F24',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  allergyIconContainer: {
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

export default AllergiesCard;
