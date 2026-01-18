import api from './index'

export interface Order {
  id: string
  orderNumber: string
  driverName: string
  driverPhone: string
  recipientName: string
  recipientPhone: string
  price: number
  status: string
  barcode: string
  receiptDate: string
  paymentStatus?: string
  parcels?: string[]
}

export const ordersApi = {
  getAll: (status?: string) => {
    return api.get<Order[]>('/orders', { params: { status } })
  },

  searchByBarcode: (barcode: string) => {
    return api.get<Order[]>('/orders/search', { params: { barcode } })
  },

  accept: (id: string) => {
    return api.post<Order>(`/orders/${id}/accept`)
  },

  issue: (id: string) => {
    return api.post<Order>(`/orders/${id}/issue`)
  },
}
