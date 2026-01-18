// Constants for the application

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const ORDER_STATUSES = {
  PENDING: 'Ожидает приемки',
  RECEIVED: 'Поступил на ПВЗ',
  ISSUED: 'Выдан',
  INCOMPLETE: 'Выдача не завершена',
} as const

export const PAYMENT_STATUSES = {
  REQUIRED: 'Требуется',
  PREPAID: 'Предоплачен',
  PAID: 'Оплачен',
} as const
