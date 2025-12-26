import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { theme } from '../../theme';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - theme.spacing.lg * 2;

export const RecommendedTrips = ({ onTripPress }: { onTripPress: (id: string) => void }) => {
  const trips = [
    {
      id: '1',
      title: 'Mountain Hiking Adventure',
      location: 'Swiss Alps, Switzerland',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800',
      duration: '7 days',
      price: '$1,299',
      rating: 4.9,
    },
    {
      id: '2',
      title: 'Beach Paradise Getaway',
      location: 'Maldives',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800',
      duration: '5 days',
      price: '$2,199',
      rating: 4.8,
    },
  ];

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recommended For You</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.tripsContainer}>
        {trips.map((trip) => (
          <TouchableOpacity 
            key={trip.id} 
            style={styles.card}
            onPress={() => onTripPress(trip.id)}
          >
            <Image 
              source={{ uri: trip.image }} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.tripTitle} numberOfLines={1}>{trip.title}</Text>
                <View style={styles.locationContainer}>
                  <Ionicons name="location-outline" size={14} color={theme.colors.textLight} />
                  <Text style={styles.locationText} numberOfLines={1}>
                    {trip.location}
                  </Text>
                </View>
                
                <View style={styles.tripDetails}>
                  <View style={styles.detailItem}>
                    <Ionicons name="time-outline" size={14} color={theme.colors.primary} />
                    <Text style={styles.detailText}>{trip.duration}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="star" size={14} color={theme.colors.warning} />
                    <Text style={styles.detailText}>{trip.rating}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.priceContainer}>
                <Text style={styles.priceLabel}>Starting from</Text>
                <Text style={styles.price}>{trip.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  seeAll: {
    color: theme.colors.primary,
    ...theme.typography.body,
    fontWeight: '500',
  },
  tripsContainer: {
    marginHorizontal: -theme.spacing.sm,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardContent: {
    padding: theme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tripTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: 4,
    maxWidth: width * 0.6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  locationText: {
    ...theme.typography.body,
    color: theme.colors.textLight,
    marginLeft: 4,
    maxWidth: width * 0.5,
  },
  tripDetails: {
    flexDirection: 'row',
    marginTop: theme.spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  detailText: {
    ...theme.typography.caption,
    color: theme.colors.textLight,
    marginLeft: 4,
  },
  priceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  priceLabel: {
    ...theme.typography.caption,
    color: theme.colors.textLight,
  },
  price: {
    ...theme.typography.h3,
    color: theme.colors.primary,
    fontWeight: '700',
  },
});
