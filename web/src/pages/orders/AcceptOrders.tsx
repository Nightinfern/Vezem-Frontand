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
}

const AcceptOrders = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const [searchBarcode, setSearchBarcode] = useState('')
  const [loading, setLoading] = useState(true)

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
          status: 'Ожидает приемки',
          barcode: 'P209235063',
          receiptDate: '2024-01-30',
        },
        {
          id: '2',
          orderNumber: '3024805',
          driverName: 'Сидоров Сидор Сидорович',
          driverPhone: '+79192345678',
          recipientName: 'Козлова Анна Сергеевна',
          recipientPhone: '+79199876543',
          price: 3500,
          status: 'Ожидает приемки',
          barcode: 'P210765468',
          receiptDate: '2024-01-30',
        },
      ])
      setLoading(false)
    }, 500)
  }, [])

  const handleBarcodeSearch = (barcode: string) => {
    setSearchBarcode(barcode)
    // TODO: Implement search by barcode
  }

  const handleAccept = (orderId: string) => {
    // TODO: Implement accept order
    console.log('Accept order:', orderId)
  }

  const filteredOrders = orders.filter((order) =>
    searchBarcode
      ? order.barcode.toLowerCase().includes(searchBarcode.toLowerCase()) ||
        order.orderNumber.includes(searchBarcode)
      : true
  )

  return (
    <div className="space-y-6">
      {/* Минималистичная панель поиска */}
      <div className="max-w-2xl">
        <QRScannerInput
          value={searchBarcode}
          onChange={setSearchBarcode}
          onScan={handleBarcodeSearch}
          placeholder="Поиск по ШК или номеру заказа"
        />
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
              onAccept={handleAccept}
              mode="accept"
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default AcceptOrders
