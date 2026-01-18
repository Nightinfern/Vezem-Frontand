import { useState, useEffect } from 'react'
import QRScannerInput from '../../components/shared/QRScannerInput'
import Icon from '../../components/icons/Icon'

interface InventoryItem {
  id: string
  barcode: string
  name: string
  expectedQuantity: number
  actualQuantity: number
  status: 'match' | 'mismatch' | 'missing' | 'extra'
}

const ScannedItems = () => {
  const [scannedItems, setScannedItems] = useState<Map<string, number>>(new Map())
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])
  const [currentBarcode, setCurrentBarcode] = useState('')
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    // TODO: Replace with actual API call
    setTimeout(() => {
      setInventoryItems([
        {
          id: '1',
          barcode: 'P209235063',
          name: 'Товар 1',
          expectedQuantity: 5,
          actualQuantity: 3,
          status: 'mismatch',
        },
        {
          id: '2',
          barcode: 'P210765468',
          name: 'Товар 2',
          expectedQuantity: 3,
          actualQuantity: 3,
          status: 'match',
        },
        {
          id: '3',
          barcode: 'P212216532',
          name: 'Товар 3',
          expectedQuantity: 2,
          actualQuantity: 4,
          status: 'extra',
        },
      ])
      setLoading(false)
    }, 500)
  }, [])

  const handleBarcodeScan = (barcode: string) => {
    if (!barcode.trim()) return

    setScannedItems((prev) => {
      const newMap = new Map(prev)
      const currentCount = newMap.get(barcode) || 0
      newMap.set(barcode, currentCount + 1)
      return newMap
    })

    // Обновляем актуальное количество в списке
    setInventoryItems((prev) =>
      prev.map((item) => {
        if (item.barcode === barcode) {
          const newQuantity = (scannedItems.get(barcode) || 0) + 1
          let status: InventoryItem['status'] = 'match'
          if (newQuantity > item.expectedQuantity) {
            status = 'extra'
          } else if (newQuantity < item.expectedQuantity) {
            status = 'mismatch'
          }
          return {
            ...item,
            actualQuantity: newQuantity,
            status,
          }
        }
        return item
      })
    )

    setCurrentBarcode('')
  }

  const getStatusColor = (status: InventoryItem['status']) => {
    switch (status) {
      case 'match':
        return 'bg-green-50 text-green-700 border-green-200'
      case 'mismatch':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'missing':
        return 'bg-red-50 text-red-700 border-red-200'
      case 'extra':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const getStatusText = (status: InventoryItem['status']) => {
    switch (status) {
      case 'match':
        return 'Совпадает'
      case 'mismatch':
        return 'Недостаточно'
      case 'missing':
        return 'Отсутствует'
      case 'extra':
        return 'Избыток'
      default:
        return ''
    }
  }

  // Показываем только отсканированные товары
  const scannedOnlyItems = inventoryItems.filter((item) => item.actualQuantity > 0)

  const filteredItems = scannedOnlyItems.filter((item) => {
    if (statusFilter === 'all') return true
    if (statusFilter === 'match') return item.status === 'match'
    if (statusFilter === 'mismatch') return item.status === 'mismatch'
    if (statusFilter === 'missing') return item.status === 'missing'
    if (statusFilter === 'extra') return item.status === 'extra'
    return true
  })

  const matchedItems = scannedOnlyItems.filter((item) => item.status === 'match').length
  const mismatchedItems = scannedOnlyItems.filter((item) => item.status !== 'match').length

  return (
    <div className="space-y-6">
      {/* Статистика просмотренных */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Просмотрено</p>
              <p className="text-2xl font-bold text-gray-900">{scannedOnlyItems.length}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Icon name="barcode" size={20} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Совпадает</p>
              <p className="text-2xl font-bold text-green-600">{matchedItems}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Icon name="checkCircle" size={20} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Требует внимания</p>
              <p className="text-2xl font-bold text-yellow-600">{mismatchedItems}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Icon name="info" size={20} className="text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Поле сканирования */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex-1">
          <QRScannerInput
            value={currentBarcode}
            onChange={setCurrentBarcode}
            onScan={handleBarcodeScan}
            placeholder="Отсканируйте ШК товара"
          />
        </div>
      </div>

      {/* Фильтры по статусу */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl inline-flex">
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
          onClick={() => setStatusFilter('match')}
          className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
            statusFilter === 'match'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Совпадает
        </button>
        <button
          onClick={() => setStatusFilter('mismatch')}
          className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
            statusFilter === 'mismatch'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Недостаточно
        </button>
        <button
          onClick={() => setStatusFilter('extra')}
          className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
            statusFilter === 'extra'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Избыток
        </button>
      </div>

      {/* Список просмотренных товаров */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-gray-400">Загрузка...</div>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <Icon name="package" size={64} className="text-gray-300 mb-4" />
          <div className="text-gray-500 text-lg">Просмотренные товары не найдены</div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ШК
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Наименование
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ожидается
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Отсканировано
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-mono text-gray-900">{item.barcode}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {item.expectedQuantity}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {item.actualQuantity}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {getStatusText(item.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default ScannedItems
