import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.7;
const CARD_MARGIN = 10;

export const PopularDestinations = ({ onDestinationPress }: { onDestinationPress: (id: string) => void }) => {
  const destinations = [
    {
      id: '1',
      name: 'Bali, Indonesia',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800',
      price: '$799',
      rating: 4.8,
    },
    {
      id: '2',
      name: 'Santorini',
      country: 'Greece',
      image: 'https://images.unsplash.com/photo-1534452203293-9a0cab2eef4f?auto=format&fit=crop&w=800',
      price: '$1,199',
      rating: 4.9,
    },
    {
      id: '3',
      name: 'Kyoto',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=800',
      price: '$1,499',
      rating: 4.7,
    },
  ];

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Destinations</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.scrollView}>
        {destinations.map((destination) => (
          <TouchableOpacity 
            key={destination.id} 
            style={styles.card}
            onPress={() => onDestinationPress(destination.id)}
          >
            <Image 
              source={{ uri: destination.image }} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.gradient}
            />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.cardTitle}>{destination.name}</Text>
                <View style={styles.locationContainer}>
                  <Text style={styles.locationText}>{destination.country}</Text>
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>{destination.rating}</Text>
                    <Text style={[styles.ratingText, { color: theme.colors.warning }]}>
                      ★
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.priceText}>from</Text>
                <Text style={styles.price}>{destination.price}</Text>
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
  scrollView: {
    flexDirection: 'row',
    paddingBottom: theme.spacing.sm,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.2,
    borderRadius: 20,
    marginRight: CARD_MARGIN,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  cardContent: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.white,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    ...theme.typography.body,
    color: theme.colors.white,
    opacity: 0.9,
    marginRight: theme.spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  ratingText: {
    ...theme.typography.caption,
    color: theme.colors.white,
    marginRight: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceText: {
    ...theme.typography.caption,
    color: theme.colors.white,
    opacity: 0.8,
  },
  price: {
    ...theme.typography.h3,
    color: theme.colors.white,
    fontWeight: '700',
  },
});
