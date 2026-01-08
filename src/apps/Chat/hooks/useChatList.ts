import { Order } from '../../../home/data/orders';
import { ordersData } from '../../../home/data/orders';

export interface ChatItem {
  id: string;
  order: Order;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
}

export const useChatList = () => {
  // Создаем список чатов на основе заказов
  const chats: ChatItem[] = ordersData.slice(0, 3).map((order) => ({
    id: order.id,
    order,
    lastMessage: 'Здравствуйте! Готов помочь с перевозкой.',
    timestamp: '10:15',
    unreadCount: order.id === '1' ? 2 : undefined,
  }));

  return {
    chats,
  };
};
