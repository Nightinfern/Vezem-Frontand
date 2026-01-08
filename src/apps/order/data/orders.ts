import { OrderStatus } from './OrderCardWithStatus';

export interface MyOrder {
  id: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  price: string;
  weight?: string;
  firstName: string;
  lastName: string;
  status: OrderStatus;
}

export const myOrdersData: MyOrder[] = [
  {
    id: '1',
    from: 'Москва',
    to: 'Санкт-Петербург',
    date: '15.01.2025',
    departureTime: '08:30',
    price: '5 000 ₽',
    weight: '500 кг',
    firstName: 'Иван',
    lastName: 'Петров',
    status: 'доставлен',
  },
  {
    id: '2',
    from: 'Казань',
    to: 'Екатеринбург',
    date: '16.01.2025',
    departureTime: '10:15',
    price: '8 500 ₽',
    weight: '1.2 т',
    firstName: 'Алексей',
    lastName: 'Смирнов',
    status: 'в_пути',
  },
  {
    id: '3',
    from: 'Новосибирск',
    to: 'Красноярск',
    date: '17.01.2025',
    departureTime: '14:20',
    price: '3 200 ₽',
    weight: '300 кг',
    firstName: 'Дмитрий',
    lastName: 'Иванов',
    status: 'принят',
  },
  {
    id: '4',
    from: 'Ростов-на-Дону',
    to: 'Сочи',
    date: '18.01.2025',
    departureTime: '09:45',
    price: '4 800 ₽',
    weight: '800 кг',
    firstName: 'Сергей',
    lastName: 'Козлов',
    status: 'принят',
  },
  {
    id: '5',
    from: 'Владивосток',
    to: 'Хабаровск',
    date: '19.01.2025',
    departureTime: '11:00',
    price: '6 500 ₽',
    weight: '600 кг',
    firstName: 'Михаил',
    lastName: 'Соколов',
    status: 'отменен',
  },
];

