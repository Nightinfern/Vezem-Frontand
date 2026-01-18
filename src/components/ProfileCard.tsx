import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Rating } from './Rating';

interface ProfileCardProps {
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  rating: number;
  totalTrips?: number;
  onRatingChange?: (rating: number) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  firstName,
  lastName,
  phone,
  email,
  rating,
  totalTrips,
  onRatingChange,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {firstName[0]?.toUpperCase()}
            {lastName[0]?.toUpperCase()}
          </Text>
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.fullName}>
            {firstName} {lastName}
          </Text>
          {phone && <Text style={styles.phone}>{phone}</Text>}
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.section}>
        <Text style={styles.label}>Рейтинг</Text>
        <View style={styles.ratingContainer}>
          <Rating
            rating={rating}
            onRatingChange={onRatingChange}
            size={20}
            interactive={!!onRatingChange}
          />
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
      </View>
      
      {totalTrips !== undefined && (
        <View style={styles.section}>
          <Text style={styles.label}>Поездок выполнено</Text>
          <Text style={styles.value}>{totalTrips}</Text>
        </View>
      )}
      
 
      
      {email && (
        <View style={styles.section}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{email}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    marginHorizontal: 16,
    marginVertical: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  nameContainer: {
    flex: 1,
  },
  fullName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginVertical: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});

