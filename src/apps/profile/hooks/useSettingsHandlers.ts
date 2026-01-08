export const useSettingsHandlers = () => {
  const handleLanguage = () => {
    console.log('Выбор языка');
  };

  const handleAbout = () => {
    console.log('О приложении');
  };

  const handlePrivacy = () => {
    console.log('Политика конфиденциальности');
  };

  return {
    handleLanguage,
    handleAbout,
    handlePrivacy,
  };
};
