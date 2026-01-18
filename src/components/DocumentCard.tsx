import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface DocumentCardProps {
  title: string;
  description?: string;
  icon: React.ReactNode;
  onPress: () => void;
  isUploaded?: boolean;
  uploadedDate?: string;
  status?: 'pending' | 'uploaded' | 'verified' | 'rejected';
}

const CheckIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 6L9 17L4 12"
      stroke="#1A1A1A"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const PlusIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 5V19M5 12H19"
      stroke="#666"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ArrowIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 18L15 12L9 6"
      stroke="#666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const DocumentCard: React.FC<DocumentCardProps> = ({
  title,
  description,
  icon,
  onPress,
  isUploaded = false,
  uploadedDate,
  status = 'pending',
}) => {
  const getStatusText = () => {
    switch (status) {
      case 'verified':
        return 'Проверен';
      case 'uploaded':
        return 'Загружено';
      case 'rejected':
        return 'Отклонен';
      default:
        return null;
    }
  };

  const getIconBackgroundColor = () => {
    return '#F3F4F6';
  };

  const getBadgeBackgroundColor = () => {
    return '#F3F4F6';
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.6}>
      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: getIconBackgroundColor() },
          ]}>
          {icon}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {description && (
            <Text style={styles.description} numberOfLines={3}>
              {description}
            </Text>
          )}
          {isUploaded && uploadedDate && (
            <View style={styles.metaRow}>
              <Text style={styles.metaText}>
                {getStatusText() && `${getStatusText()} • `}
                {uploadedDate}
              </Text>
            </View>
          )}
          {!isUploaded && (
            <Text style={styles.hintText}>
              Нажмите, чтобы загрузить документ
            </Text>
          )}
        </View>
        <View style={styles.actionContainer}>
          {isUploaded ? (
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getBadgeBackgroundColor() },
              ]}>
              <CheckIcon />
            </View>
          ) : (
            <View
              style={[
                styles.addButton,
                { backgroundColor: getBadgeBackgroundColor() },
              ]}>
              <PlusIcon />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    marginVertical: 8,
    marginHorizontal: 16,
    minHeight: 200,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  content: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  textContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 10,
    lineHeight: 28,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#666',
    marginBottom: 12,
    lineHeight: 22,
    textAlign: 'center',
  },
  metaRow: {
    marginTop: 4,
  },
  metaText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '400',
    textAlign: 'center',
  },
  hintText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '400',
    marginTop: 4,
    textAlign: 'center',
  },
  actionContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  statusBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

