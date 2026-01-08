import { useState } from 'react';
import { Message } from './useChatMessages';

interface UseChatHandlersProps {
  addMessage: (message: Message) => void;
}

export const useChatHandlers = ({ addMessage }: UseChatHandlersProps) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message.trim(),
        isDriver: false,
        timestamp: new Date().toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      addMessage(newMessage);
      setMessage('');

      // Симуляция ответа от водителя через 2 секунды
      setTimeout(() => {
        const driverResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: 'Понял, спасибо за уточнение!',
          isDriver: true,
          timestamp: new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };
        addMessage(driverResponse);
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
