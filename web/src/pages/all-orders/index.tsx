import { useState, useEffect } from 'react'
import OrderCard from '../../components/orders/OrderCard'
import QRScannerInput from '../../components/shared/QRScannerInput'
import Icon from '../../components/icons/Icon'

interface Order {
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

const AllOrders = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const [searchBarcode, setSearchBarcode] = useState('')
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    // TODO: Replace with actual API call
    setTimeout(() => {
      setOrders([
        {
          id: '1',
          orderNumber: '3024804',
          driverName: 'Иванов Иван Иванович',
          driverPhone: '+79191234567',
          recipientName: 'Петров Петр Петрович',
          recipientPhone: '+79198765432',
          price: 2500,
          status: 'Выдача не завершена',
          barcode: 'P209235063',
          receiptDate: '2024-01-30',
          paymentStatus: 'Требуется',
          parcels: ['P209 23 5063'],
        },
        {
          id: '2',
          orderNumber: '2808833',
          driverName: 'Сидоров Сидор Сидорович',
          driverPhone: '+79192345678',
          recipientName: 'Козлова Анна Сергеевна',
          recipientPhone: '+79199876543',
          price: 3500,
          status: 'Поступил на ПВЗ',
          barcode: 'P210765468',
          receiptDate: '2024-01-30',
          paymentStatus: 'Предоплачен',
          parcels: ['P210 76 5468', 'P274 32 4801'],
        },
        {
          id: '3',
          orderNumber: '3027631',
          driverName: 'Петров Петр Петрович',
          driverPhone: '+79193456789',
          recipientName: 'Смирнов Алексей Владимирович',
          recipientPhone: '+79190987654',
          price: 1800,
          status: 'Поступил на ПВЗ',
          barcode: 'P212216532',
          receiptDate: '2024-01-30',
          paymentStatus: 'Требуется',
          parcels: ['P212 21 6532'],
        },
        {
          id: '4',
          orderNumber: '3024805',
          driverName: 'Козлов Дмитрий Сергеевич',
          driverPhone: '+79194567890',
          recipientName: 'Иванова Мария Петровна',
          recipientPhone: '+79191112233',
          price: 4200,
          status: 'Ожидает приемки',
          barcode: 'P213456789',
          receiptDate: '2024-01-31',
        },
        {
          id: '5',
          orderNumber: '3024806',
          driverName: 'Смирнов Андрей Викторович',
          driverPhone: '+79195678901',
          recipientName: 'Петрова Елена Александровна',
          recipientPhone: '+79192223344',
          price: 3100,
          status: 'Выдан',
          barcode: 'P214567890',
          receiptDate: '2024-01-29',
          paymentStatus: 'Оплачен',
          parcels: ['P214 56 7890'],
        },
      ])
      setLoading(false)
    }, 500)
  }, [])

  const handleBarcodeSearch = (barcode: string) => {
    setSearchBarcode(barcode)
    // TODO: Implement search by barcode
  }

  const filteredOrders = orders.filter((order) => {
    // Фильтр по поиску
    const matchesSearch =
      !searchBarcode ||
      order.barcode.toLowerCase().includes(searchBarcode.toLowerCase()) ||
      order.orderNumber.includes(searchBarcode) ||
      order.recipientPhone.includes(searchBarcode) ||
      order.recipientName.toLowerCase().includes(searchBarcode.toLowerCase())

    // Фильтр по статусу
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'pending' && order.status === 'Ожидает приемки') ||
      (statusFilter === 'received' && order.status === 'Поступил на ПВЗ') ||
      (statusFilter === 'incomplete' &&
        order.status === 'Выдача не завершена') ||
      (statusFilter === 'issued' && order.status === 'Выдан')

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Все заказы</h1>

        {/* Панель поиска и фильтров */}
        <div className="space-y-4">
          <div className="max-w-2xl">
            <QRScannerInput
              value={searchBarcode}
              onChange={setSearchBarcode}
              onScan={handleBarcodeSearch}
              placeholder="Поиск по ШК, номеру заказа, получателю"
            />
          </div>

          {/* Фильтр по статусу */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl inline-flex flex-wrap">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === 'all'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Все
            </button>
            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === 'pending'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ожидают приемки
            </button>
            <button
              onClick={() => setStatusFilter('received')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === 'received'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Поступили на ПВЗ
            </button>
            <button
              onClick={() => setStatusFilter('incomplete')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === 'incomplete'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Выдача не завершена
            </button>
            <button
              onClick={() => setStatusFilter('issued')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                statusFilter === 'issued'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Выданные
            </button>
          </div>
        </div>
      </div>

      {/* Карточки заказов */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-gray-400">Загрузка...</div>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <Icon name="orders" size={64} className="text-gray-300 mb-4" />
          <div className="text-gray-500 text-lg">Заказы не найдены</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              mode="view"
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default AllOrders
