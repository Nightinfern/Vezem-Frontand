import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ProfileCard } from '../../../components/ProfileCard';
import { DriverButton } from '../../../components/DriverButton';
import { StatsCard } from '../../../components/StatsCard';
import { MenuCard } from '../../../components/MenuCard';
import {
  HistoryIcon,
  DocumentsIcon,
  SupportIcon,
  SettingsIcon,
  LogoutIcon,
} from '../../../components/icons/MenuIcons';
import { useProfile, useProfileHandlers } from '../hooks';

const Profile: React.FC = () => {
  const { rating, setRating, isDriver, setIsDriver, bottomMargin } =
    useProfile();
  const {
    handleRatingChange,
    handleBecomeDriver,
    handleHistory,
    handleDocuments,
    handleSupport,
    handleSettings,
    handleLogout,
  } = useProfileHandlers({ setIsDriver });

  const menuItems = [
    {
      id: 'history',
      title: 'История поездок',
      icon: <HistoryIcon />,
      onPress: handleHistory,
    },
    {
      id: 'documents',
      title: 'Документы',
      icon: <DocumentsIcon />,
      onPress: handleDocuments,
    },
    {
      id: 'support',
      title: 'Поддержка',
      icon: <SupportIcon />,
      onPress: handleSupport,
    },
    {
      id: 'settings',
      title: 'Настройки',
      icon: <SettingsIcon />,
      onPress: handleSettings,
    },
    {
      id: 'logout',
      title: 'Выйти',
      icon: <LogoutIcon />,
      onPress: handleLogout,
      showArrow: false,
      isDestructive: true,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={[styles.wrapper, { marginBottom: bottomMargin }]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <ProfileCard
            firstName="Иван"
            lastName="Петров"
            phone="+7 (999) 123-45-67"
            email="ivan.petrov@example.com"
            rating={rating}
            totalTrips={42}
            onRatingChange={(newRating) => {
              setRating(newRating);
              handleRatingChange(newRating);
            }}
          />
          <MenuCard items={menuItems} />
          {!isDriver && <DriverButton onPress={handleBecomeDriver} />}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  wrapper: {
    flex: 1,
    marginTop: 110,
  },
  header: {
    marginTop: 20,
    marginBottom: 50,
    paddingHorizontal: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scrollContent: {
    paddingBottom: 20,
  },
});

export default Profile;

