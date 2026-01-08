import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface RatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: number;
  interactive?: boolean;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  onRatingChange,
  size = 20,
  interactive = false,
}) => {
  const [localRating, setLocalRating] = useState(rating);
  const currentRating = interactive ? localRating : rating;
  const maxRating = 5;

  const handlePress = (newRating: number) => {
    if (interactive && onRatingChange) {
      setLocalRating(newRating);
      onRatingChange(newRating);
    }
  };

  const StarIcon = ({ filled, onPress, isLast }: { filled: boolean; onPress: () => void; isLast?: boolean }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!interactive}
      activeOpacity={interactive ? 0.7 : 1}
      style={!isLast && { marginRight: 4 }}>
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          fill={filled ? '#FFD700' : '#E0E0E0'}
          stroke={filled ? '#FFD700' : '#E0E0E0'}
          strokeWidth="1"
        />
      </Svg>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {Array.from({ length: maxRating }, (_, index) => {
        const starValue = index + 1;
        const filled = starValue <= Math.round(currentRating);
        const isLast = index === maxRating - 1;
        
        return (
          <StarIcon
            key={index}
            filled={filled}
            onPress={() => handlePress(starValue)}
            isLast={isLast}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

