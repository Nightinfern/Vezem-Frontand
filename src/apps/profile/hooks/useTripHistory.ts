import { OrderStatus } from '../../order/data/OrderCardWithStatus';

export interface TripHistoryItem {
  id: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  price: string;
  weight?: string;
  passengerName: string;
  status: OrderStatus;
}

const tripHistoryData: TripHistoryItem[] = [
  {
    id: '1',
    from: 'Москва',
    to: 'Санкт-Петербург',
    date: '10.01.2025',
    departureTime: '08:30',
    price: '5 000 ₽',
    weight: '500 кг',
    passengerName: 'Анна Смирнова',
    status: 'доставлен',
  },
  {
    id: '2',
    from: 'Казань',
    to: 'Екатеринбург',
    date: '08.01.2025',
    departureTime: '10:15',
    price: '8 500 ₽',
    weight: '1.2 т',
    passengerName: 'Дмитрий Козлов',
    status: 'доставлен',
  },
  {
    id: '3',
    from: 'Новосибирск',
    to: 'Красноярск',
    date: '05.01.2025',
    departureTime: '14:20',
    price: '3 200 ₽',
    weight: '300 кг',
    passengerName: 'Елена Петрова',
    status: 'доставлен',
  },
  {
    id: '4',
    from: 'Ростов-на-Дону',
    to: 'Сочи',
    date: '03.01.2025',
    departureTime: '09:45',
    price: '4 800 ₽',
    weight: '800 кг',
    passengerName: 'Сергей Иванов',
    status: 'доставлен',
  },
  {
    id: '5',
    from: 'Владивосток',
    to: 'Хабаровск',
    date: '01.01.2025',
    departureTime: '11:00',
    price: '6 500 ₽',
    weight: '600 кг',
    passengerName: 'Мария Соколова',
    status: 'доставлен',
  },
];

export const useTripHistory = () => {
  const trips: TripHistoryItem[] = tripHistoryData;

  return {
    trips,
  };
};
