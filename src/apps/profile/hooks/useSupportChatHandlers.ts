import { useState } from 'react';
import { SupportMessage } from './useSupportChatMessages';

interface UseSupportChatHandlersProps {
  addMessage: (message: SupportMessage) => void;
}

export const useSupportChatHandlers = ({
  addMessage,
}: UseSupportChatHandlersProps) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      const newMessage: SupportMessage = {
        id: Date.now().toString(),
        text: message.trim(),
        isSupport: false,
        timestamp: new Date().toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      addMessage(newMessage);
      setMessage('');

      // Симуляция ответа от поддержки через 2 секунды
      setTimeout(() => {
        const supportResponse: SupportMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Спасибо за обращение! Мы рассмотрим ваш вопрос и ответим в ближайшее время.',
          isSupport: true,
          timestamp: new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };
        addMessage(supportResponse);
      }, 2000);
    }
  };

  const handleAttachPhoto = () => {
    console.log('Прикрепить фото');
    // Здесь будет логика выбора и прикрепления фото
    // Можно использовать react-native-image-picker или expo-image-picker
  };

  return {
    message,
    setMessage,
    handleSend,
    handleAttachPhoto,
  };
};
