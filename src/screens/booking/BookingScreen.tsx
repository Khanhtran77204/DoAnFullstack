import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { theme } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type BookingScreenRouteProp = RouteProp<RootStackParamList, 'Booking'>;

interface BookingScreenProps {
  route: BookingScreenRouteProp;
}

const BookingScreen = ({ route }: BookingScreenProps) => {
  const id = route?.params?.id;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Booking Details</Text>
      <View style={styles.card}>
        <Text style={styles.bookingId}>Booking ID: {id || 'N/A'}</Text>
        {/* Add more booking details here */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    ...theme.typography.h1,
    marginBottom: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  bookingId: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
});

export default BookingScreen;