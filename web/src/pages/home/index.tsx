import { useEffect, useState } from 'react'
import Icon from '../../components/icons/Icon'
import Pagination from '../../components/shared/Pagination'

interface Statistics {
  issued: number
  received: number
  totalEarnings: number
}

interface Order {
  id: string
  orderNumber: string
  recipientName: string
  recipientPhone: string
  price: number
  status: string
  receiptDate: string
  issueDate?: string
  type: 'received' | 'issued'
}

const Home = () => {
  const [stats, setStats] = useState<Statistics>({
    issued: 0,
    received: 0,
    totalEarnings: 0,
  })
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [dateFilter, setDateFilter] = useState<string>('all')
  const itemsPerPage = 10

  useEffect(() => {
    // TODO: Replace with actual API call
    setTimeout(() => {
      setStats({
        issued: 2039,
        received: 600,
        totalEarnings: 125000,
      })

      // Генерируем тестовые данные для заказов
      const mockOrders: Order[] = []
      const today = new Date()
      
      for (let i = 0; i < 50; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - Math.floor(i / 5))
        
        mockOrders.push({
          id: `order-${i}`,
          orderNumber: `${3000000 + i}`,
          recipientName: `Получатель ${i + 1}`,
          recipientPhone: `+7919${String(1000000 + i).slice(-7)}`,
          price: Math.floor(Math.random() * 5000) + 1000,
          status: i % 3 === 0 ? 'Выдан' : i % 3 === 1 ? 'Поступил на ПВЗ' : 'Ожидает приемки',
          receiptDate: date.toISOString().split('T')[0],
          issueDate: i % 3 === 0 ? date.toISOString().split('T')[0] : undefined,
          type: i % 3 === 0 ? 'issued' : 'received',
        })
      }

      setOrders(mockOrders)
      setLoading(false)
    }, 500)
  }, [])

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

  const getFilteredOrders = () => {
    let filtered = [...orders]

    // Фильтр по дате
    if (dateFilter !== 'all') {
      const today = new Date()
      const filterDate = new Date(today)
      
      if (dateFilter === 'today') {
        filterDate.setHours(0, 0, 0, 0)
        filtered = filtered.filter((order) => {
          const orderDate = new Date(order.receiptDate)
          orderDate.setHours(0, 0, 0, 0)
          return orderDate.getTime() === filterDate.getTime()
        })
      } else if (dateFilter === 'week') {
        filterDate.setDate(filterDate.getDate() - 7)
        filtered = filtered.filter((order) => {
          const orderDate = new Date(order.receiptDate)
          return orderDate >= filterDate
        })
      } else if (dateFilter === 'month') {
        filterDate.setMonth(filterDate.getMonth() - 1)
        filtered = filtered.filter((order) => {
          const orderDate = new Date(order.receiptDate)
          return orderDate >= filterDate
        })
      }
    }

    return filtered
  }

  const filteredOrders = getFilteredOrders()
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  if (loading) {
    return <div className="text-center py-8">Загрузка...</div>
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Сводка</h1>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Выданных заказов</p>
              <p className="text-3xl font-bold text-gray-900">{stats.issued}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Icon name="checkCircle" size={28} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Принятых заказов</p>
              <p className="text-3xl font-bold text-gray-900">{stats.received}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Icon name="package" size={28} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Общий заработок</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalEarnings.toLocaleString('ru-RU')} ₽
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Icon name="money" size={28} className="text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Все заказы в ПВЗ */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Все заказы в ПВЗ</h2>
            
            {/* Фильтр по дате */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => {
                  setDateFilter('all')
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateFilter === 'all'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Все
              </button>
              <button
                onClick={() => {
                  setDateFilter('today')
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateFilter === 'today'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Сегодня
              </button>
              <button
                onClick={() => {
                  setDateFilter('week')
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateFilter === 'week'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Неделя
              </button>
              <button
                onClick={() => {
                  setDateFilter('month')
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateFilter === 'month'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Месяц
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Номер
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Получатель
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакт
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Цена
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата приёмки
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата выдачи
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      #{order.orderNumber}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{order.recipientName}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{order.recipientPhone}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {order.price.toLocaleString('ru-RU')} ₽
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(order.receiptDate)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                    {order.issueDate ? formatDate(order.issueDate) : '-'}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'Выдан'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'Поступил на ПВЗ'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Пагинация */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredOrders.length}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>
    </div>
  )
}

export default Home
