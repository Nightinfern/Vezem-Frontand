import { useState, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native';

export interface SupportMessage {
  id: string;
  text: string;
  isSupport: boolean;
  timestamp: string;
  image?: string;
}

export const useSupportChatMessages = (
  scrollViewRef: React.RefObject<ScrollView>,
) => {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: '1',
      text: 'Здравствуйте! Чем могу помочь?',
      isSupport: true,
      timestamp: '10:15',
    },
  ]);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, scrollViewRef]);

  const addMessage = (message: SupportMessage) => {
    setMessages((prev) => [...prev, message]);
  };

  return {
    messages,
    addMessage,
  };
};
