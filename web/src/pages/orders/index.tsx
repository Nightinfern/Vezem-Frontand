import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import AcceptOrders from './AcceptOrders'
import IssueOrders from './IssueOrders'

const Orders = () => {

  return (
    <div className="space-y-8">
      {/* Заголовок и табы */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Заказы</h1>
        
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl inline-flex">
          <NavLink
            to="/orders/accept"
            className={({ isActive }) =>
              `px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`
            }
          >
            Приемка
          </NavLink>
          <NavLink
            to="/orders/issue"
            className={({ isActive }) =>
              `px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`
            }
          >
            Выдача
          </NavLink>
        </div>
      </div>

      {/* Content */}
      <Routes>
        <Route path="/" element={<Navigate to="/orders/accept" replace />} />
        <Route path="/accept" element={<AcceptOrders />} />
        <Route path="/issue" element={<IssueOrders />} />
      </Routes>
    </div>
  )
}

export default Orders
