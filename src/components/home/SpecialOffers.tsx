import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.6;
const CARD_MARGIN = 10;

export const SpecialOffers = ({ onOfferPress }: { onOfferPress: (id: string) => void }) => {
  const offers = [
    {
      id: '1',
      title: 'Summer Vacation',
      description: 'Up to 40% off on selected destinations',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800',
      code: 'SUMMER24',
    },
    {
      id: '2',
      title: 'Weekend Getaway',
      description: 'Special rates for weekend trips',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800',
      code: 'WEEKEND20',
    },
    {
      id: '3',
      title: 'Family Package',
      description: 'Kids stay and eat for free',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800',
      code: 'FAMILY30',
    },
  ];

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Special Offers</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.scrollView}>
        {offers.map((offer) => (
          <TouchableOpacity 
            key={offer.id} 
            style={styles.card}
            onPress={() => onOfferPress(offer.id)}
          >
            <Image 
              source={{ uri: offer.image }} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.gradient}
            />
            <View style={styles.cardContent}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{offer.code}</Text>
              </View>
              <View>
                <Text style={styles.cardTitle}>{offer.title}</Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                  {offer.description}
                </Text>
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
    height: CARD_WIDTH * 0.8,
    borderRadius: 16,
    marginRight: CARD_MARGIN,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: theme.colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    height: '100%',
  },
  cardContent: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
    height: '100%',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: theme.spacing.sm,
  },
  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.white,
    fontWeight: '700',
  },
  cardTitle: {
    ...theme.typography.h3,
    color: theme.colors.white,
    marginBottom: 4,
    fontWeight: '700',
  },
  cardDescription: {
    ...theme.typography.body,
    color: theme.colors.white,
    opacity: 0.9,
  },
});
