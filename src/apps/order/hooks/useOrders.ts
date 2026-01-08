import { myOrdersData, MyOrder } from '../data/orders';

export const useOrders = () => {
  const orders: MyOrder[] = myOrdersData;

  return {
    orders,
  };
};
