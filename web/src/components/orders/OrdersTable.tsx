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
  paymentStatus: string
  parcels: string[]
}

interface OrdersTableProps {
  orders: Order[]
  onIssue: (orderId: string) => void
  processing?: string | null
}

const OrdersTable: React.FC<OrdersTableProps> = ({
  orders,
  onIssue,
  processing,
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

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Действие
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Номер
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Статус
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                Посылки
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Статус оплаты
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Получатель
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                Контакт
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Дата
              </th>
              <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Цена
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-2 md:px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center gap-1 md:gap-2">
                    <button
                      onClick={() => onIssue(order.id)}
                      disabled={processing === order.id || order.status === 'Выдан'}
                      className="bg-yandex-yellow text-yandex-black px-2 md:px-3 py-1 rounded text-xs md:text-sm font-medium hover:bg-yandex-yellow-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                    >
                      {processing === order.id ? (
                        <>
                          <svg
                            className="animate-spin h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Обработка...
                        </>
                      ) : order.status === 'Выдан' ? (
                        'Выдан'
                      ) : (
                        'Выдать'
                      )}
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600 text-sm">
                      ℹ️
                    </button>
                  </div>
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap">
                  <div className="text-xs md:text-sm font-medium text-gray-900">
                    {order.orderNumber}
                  </div>
                  <div className="lg:hidden text-xs text-gray-500 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'Поступил на ПВЗ'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'Выдача не завершена'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap hidden lg:table-cell">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === 'Поступил на ПВЗ'
                        ? 'bg-blue-100 text-blue-800'
                        : order.status === 'Выдача не завершена'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-2 md:px-4 py-3 hidden md:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {order.parcels.map((parcel, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {parcel}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap hidden lg:table-cell">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.paymentStatus === 'Предоплачен'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-2 md:px-4 py-3">
                  <div className="text-xs md:text-sm text-gray-900">{order.recipientName}</div>
                  <div className="text-xs text-gray-500">Водитель: {order.driverName}</div>
                  <div className="md:hidden text-xs text-gray-500 mt-1">{order.recipientPhone}</div>
                  <div className="lg:hidden text-xs text-gray-500 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        order.paymentStatus === 'Предоплачен'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap hidden md:table-cell">
                  <div className="text-xs md:text-sm text-gray-900">{order.recipientPhone}</div>
                  <div className="text-xs text-gray-500">{order.driverPhone}</div>
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap text-xs md:text-sm text-gray-500 hidden lg:table-cell">
                  {formatDate(order.receiptDate)}
                </td>
                <td className="px-2 md:px-4 py-3 whitespace-nowrap">
                  <div className="text-xs md:text-sm font-medium text-gray-900">
                    {order.price.toLocaleString('ru-RU')} ₽
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default OrdersTable
