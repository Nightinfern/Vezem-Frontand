import { useState, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native';

export interface Message {
  id: string;
  text: string;
  isDriver: boolean;
  timestamp: string;
  image?: string;
}

export const useChatMessages = (scrollViewRef: React.RefObject<ScrollView>) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Здравствуйте! Готов помочь с перевозкой.',
      isDriver: true,
      timestamp: '10:15',
    },
  ]);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, scrollViewRef]);

  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  return {
    messages,
    addMessage,
  };
};
