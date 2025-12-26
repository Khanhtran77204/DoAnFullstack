import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { SearchBar } from '../../components/home/SearchBar';
import { PopularDestinations } from '../../components/home/PopularDestinations';
import { SpecialOffers } from '../../components/home/SpecialOffers';
import { RecommendedTrips } from '../../components/home/RecommendedTrips';

export const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    // Navigate to search results
    navigation.navigate('Search', { query: searchQuery });
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, Traveler!</Text>
            <Text style={styles.subtitle}>Where do you want to explore today?</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image 
              source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }} 
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <SearchBar 
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSearch={handleSearch}
          style={styles.searchBar}
        />

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id}
                style={[
                  styles.categoryItem, 
                  category.active && styles.activeCategory
                ]}
                onPress={() => console.log('Category:', category.name)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Ionicons name={category.icon} size={20} color="white" />
                </View>
                <Text style={styles.categoryText}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Destinations */}
        <PopularDestinations 
          onDestinationPress={(id) => navigation.navigate('Destination', { id })}
        />

        {/* Special Offers */}
        <SpecialOffers 
          onOfferPress={(id) => navigation.navigate('Offer', { id })}
        />

        {/* Recommended Trips */}
        <RecommendedTrips 
          onTripPress={(id) => navigation.navigate('Trip', { id })}
        />
      </ScrollView>
    </View>
  );
};

const categories = [
  { id: '1', name: 'Beach', icon: 'beach', color: '#FF6B6B', active: true },
  { id: '2', name: 'Mountain', icon: 'terrain', color: '#4ECDC4' },
  { id: '3', name: 'City', icon: 'business', color: '#45B7D1' },
  { id: '4', name: 'Camping', icon: 'bonfire', color: '#96CEB4' },
  { id: '5', name: 'Skiing', icon: 'snow', color: '#D4A5A5' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 100, // Add padding for tab bar
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  greeting: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textLight,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  searchBar: {
    marginBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  categoriesContainer: {
    flexDirection: 'row',
    marginHorizontal: -theme.spacing.sm,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: theme.spacing.lg,
    padding: theme.spacing.sm,
    borderRadius: 12,
  },
  activeCategory: {
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  categoryText: {
    ...theme.typography.caption,
    color: theme.colors.text,
    fontWeight: '500',
  },
});
