interface UseDocumentsHandlersProps {
  setPassportUploaded: (value: boolean) => void;
  setLicenseUploaded: (value: boolean) => void;
  setInsuranceUploaded: (value: boolean) => void;
  setVehicleRegistrationUploaded: (value: boolean) => void;
}

export const useDocumentsHandlers = ({
  setPassportUploaded,
  setLicenseUploaded,
  setInsuranceUploaded,
  setVehicleRegistrationUploaded,
}: UseDocumentsHandlersProps) => {
  const handleAddPassport = () => {
    console.log('Добавить фото паспорта');
    setTimeout(() => {
      setPassportUploaded(true);
    }, 500);
  };

  const handleAddLicense = () => {
    console.log('Добавить водительские права');
    setTimeout(() => {
      setLicenseUploaded(true);
    }, 500);
  };

  const handleAddInsurance = () => {
    console.log('Добавить страховку');
    setTimeout(() => {
      setInsuranceUploaded(true);
    }, 500);
  };

  const handleAddVehicleRegistration = () => {
    console.log('Добавить техпаспорт');
    setTimeout(() => {
      setVehicleRegistrationUploaded(true);
    }, 500);
  };

  return {
    handleAddPassport,
    handleAddLicense,
    handleAddInsurance,
    handleAddVehicleRegistration,
  };
};
