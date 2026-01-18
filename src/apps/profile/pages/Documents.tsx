import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DocumentCard } from '../../../components/DocumentCard';
import { DriverLicenseIcon } from '../../../components/icons/DriverLicenseIcon';
import { PassportIcon } from '../../../components/icons/PassportIcon';
import Svg, { Path } from 'react-native-svg';
import { useDocuments, useDocumentsHandlers } from '../hooks';

const BackIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 12H5M5 12L12 19M5 12L12 5"
      stroke="#1A1A1A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

interface DocumentItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  isUploaded: boolean;
  uploadedDate?: string;
  status: 'pending' | 'uploaded' | 'verified' | 'rejected';
  onPress: () => void;
}

const Documents = () => {
  const navigation = useNavigation();
  const {
    isDriver,
    passportUploaded,
    licenseUploaded,
    insuranceUploaded,
    vehicleRegistrationUploaded,
    setPassportUploaded,
    setLicenseUploaded,
    setInsuranceUploaded,
    setVehicleRegistrationUploaded,
  } = useDocuments();

  const {
    handleAddPassport,
    handleAddLicense,
    handleAddInsurance,
    handleAddVehicleRegistration,
  } = useDocumentsHandlers({
    setPassportUploaded,
    setLicenseUploaded,
    setInsuranceUploaded,
    setVehicleRegistrationUploaded,
  });

  const documents: DocumentItem[] = [
    {
      id: 'passport',
      title: 'Фото паспорта',
      description: 'Загрузите фото главной страницы паспорта',
      icon: (
        <PassportIcon width={40} height={40} color="#1A1A1A" />
      ),
      isUploaded: passportUploaded,
      uploadedDate: passportUploaded ? '15.01.2025' : undefined,
      status: (passportUploaded ? 'uploaded' : 'pending') as 'pending' | 'uploaded' | 'verified' | 'rejected',
      onPress: handleAddPassport,
    },
    ...(isDriver
      ? [
          {
            id: 'license',
            title: 'Водительские права',
            description: 'Загрузите фото водительского удостоверения',
            icon: (
              <DriverLicenseIcon width={40} height={40} color="#1A1A1A" />
            ),
            isUploaded: licenseUploaded,
            uploadedDate: licenseUploaded ? '15.01.2025' : undefined,
            status: (licenseUploaded ? 'uploaded' : 'pending') as 'pending' | 'uploaded' | 'verified' | 'rejected',
            onPress: handleAddLicense,
          },
          {
            id: 'insurance',
            title: 'Страховка',
            description: 'Загрузите фото полиса ОСАГО',
            icon: (
              <PassportIcon width={40} height={40} color="#1A1A1A" />
            ),
            isUploaded: insuranceUploaded,
            uploadedDate: insuranceUploaded ? '16.01.2025' : undefined,
            status: (insuranceUploaded ? 'uploaded' : 'pending') as 'pending' | 'uploaded' | 'verified' | 'rejected',
            onPress: handleAddInsurance,
          },
          {
            id: 'vehicle',
            title: 'Техпаспорт ТС',
            description: 'Загрузите фото свидетельства о регистрации ТС',
            icon: (
              <DriverLicenseIcon width={40} height={40} color="#1A1A1A" />
            ),
            isUploaded: vehicleRegistrationUploaded,
            uploadedDate: vehicleRegistrationUploaded
              ? '17.01.2025'
              : undefined,
            status: (vehicleRegistrationUploaded ? 'uploaded' : 'pending') as 'pending' | 'uploaded' | 'verified' | 'rejected',
            onPress: handleAddVehicleRegistration,
          },
        ]
      : []),
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.title}>Документы на подтверждение</Text>
      </View>
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        decelerationRate="fast">
        {documents.map((doc, index) => (
          <View key={doc.id} style={styles.section}>
       
            {index === 1 && isDriver && (
              <Text style={styles.sectionTitle}>Водительские документы</Text>
            )}
            <DocumentCard
              title={doc.title}
              description={doc.description}
              icon={doc.icon}
              onPress={doc.onPress}
              isUploaded={doc.isUploaded}
              uploadedDate={doc.uploadedDate}
              status={doc.status}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
    paddingHorizontal: 22,
  },
});

export default Documents;

