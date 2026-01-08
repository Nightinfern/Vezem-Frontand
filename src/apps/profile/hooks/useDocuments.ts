import { useState } from 'react';

export const useDocuments = () => {
  const [isDriver, setIsDriver] = useState(true);
  const [passportUploaded, setPassportUploaded] = useState(false);
  const [licenseUploaded, setLicenseUploaded] = useState(false);
  const [insuranceUploaded, setInsuranceUploaded] = useState(false);
  const [vehicleRegistrationUploaded, setVehicleRegistrationUploaded] =
    useState(false);

  return {
    isDriver,
    passportUploaded,
    licenseUploaded,
    insuranceUploaded,
    vehicleRegistrationUploaded,
    setPassportUploaded,
    setLicenseUploaded,
    setInsuranceUploaded,
    setVehicleRegistrationUploaded,
  };
};
