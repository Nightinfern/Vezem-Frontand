import Icon from '../icons/Icon'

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

interface OrderCardProps {
  order: Order
  onAccept?: (orderId: string) => void 
  onIssue?: (orderId: string) => void
  mode: 'accept' | 'issue' | 'view'
  processing?: boolean
}

const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onAccept,
  onIssue,
  mode,
  processing = false,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Сегодня'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Вчера'
    } else {
      return date.toLocaleDateString('ru-RU')
    }
  }

  const getStatusColor = () => {
    if (order.status === 'Выдан') return 'bg-green-50 text-green-700 border-green-200'
    if (order.status === 'Поступил на ПВЗ' || order.status === 'Ожидает приемки')
      return 'bg-blue-50 text-blue-700 border-blue-200'
    if (order.status === 'Выдача не завершена')
      return 'bg-yellow-50 text-yellow-700 border-yellow-200'
    return 'bg-gray-50 text-gray-700 border-gray-200'
  }

  const getPaymentStatusColor = () => {
    if (order.paymentStatus === 'Предоплачен' || order.paymentStatus === 'Оплачен')
      return 'bg-green-100 text-green-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md hover:border-gray-200 transition-all duration-200 flex flex-col">
      {/* Заголовок с номером заказа и статусом */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-0.5">
            #{order.orderNumber}
          </h3>
          <p className="text-xs text-gray-400 font-mono">{order.barcode}</p>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor()}`}
        >
          {order.status}
        </span>
      </div>

      {/* Цена */}
      <div className="mb-3 pb-3 border-b border-gray-100">
        <div className="flex items-baseline gap-1.5">
          <span className="text-xl font-bold text-gray-900">
            {order.price.toLocaleString('ru-RU')}
          </span>
          <span className="text-xs text-gray-500">₽</span>
        </div>
      </div>

      {/* Информация о получателе */}
      <div className="mb-3 space-y-2">
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Получатель</p>
          <p className="text-sm font-semibold text-gray-900">
            {order.recipientName}
          </p>
          <p className="text-xs text-gray-500">{order.recipientPhone}</p>
        </div>

        <div>
          <p className="text-xs text-gray-400 mb-0.5">Водитель</p>
          <p className="text-sm text-gray-700">{order.driverName}</p>
          <p className="text-xs text-gray-500">{order.driverPhone}</p>
        </div>
      </div>

      {/* Статус оплаты и посылки */}
      <div className="mb-3 space-y-1.5">
        {order.paymentStatus && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Оплата:</span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium ${getPaymentStatusColor()}`}
            >
              {order.paymentStatus}
            </span>
          </div>
        )}

        {order.parcels && order.parcels.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-400">Посылки:</span>
            {order.parcels.map((parcel, idx) => (
              <span
                key={idx}
                className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono"
              >
                {parcel}
              </span>
            ))}
          </div>
        )}

        <div className="text-xs text-gray-400">
          Приёмка: {formatDate(order.receiptDate)}
        </div>
      </div>

      {/* Кнопка действия */}
      {(mode === 'accept' || mode === 'issue') && (
        <div className="mt-auto pt-3 border-t border-gray-100">
          {mode === 'accept' && onAccept && (
            <button
              onClick={() => onAccept(order.id)}
              className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm shadow-sm hover:shadow"
            >
              Принять заказ
            </button>
          )}
          {mode === 'issue' && onIssue && (
            <button
              onClick={() => onIssue(order.id)}
              disabled={processing || order.status === 'Выдан'}
              className="w-full bg-yandex-yellow text-yandex-black px-4 py-2 rounded-lg hover:bg-yandex-yellow-dark transition-colors font-medium text-sm shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <Icon
                    name="spinner"
                    size={16}
                    className="animate-spin"
                  />
                  Обработка...
                </>
              ) : order.status === 'Выдан' ? (
                <>
                  <Icon name="check" size={16} />
                  Заказ выдан
                </>
              ) : (
                'Выдать заказ'
              )}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default OrderCard
