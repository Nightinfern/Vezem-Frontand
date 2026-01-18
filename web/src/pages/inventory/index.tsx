import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import AllItems from './AllItems'
import ScannedItems from './ScannedItems'

const Inventory = () => {
  return (
    <div className="space-y-8">
      {/* Заголовок и табы */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Инвентаризация</h1>
        
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl inline-flex">
          <NavLink
            to="/inventory/all"
            className={({ isActive }) =>
              `px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`
            }
          >
            Все товары в ПВЗ
          </NavLink>
          <NavLink
            to="/inventory/scanned"
            className={({ isActive }) =>
              `px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`
            }
          >
            Просмотрено
          </NavLink>
        </div>
      </div>

      {/* Content */}
      <Routes>
        <Route path="/" element={<Navigate to="/inventory/all" replace />} />
        <Route path="/all" element={<AllItems />} />
        <Route path="/scanned" element={<ScannedItems />} />
      </Routes>
    </div>
  )
}

export default Inventory
