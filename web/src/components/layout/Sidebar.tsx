import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Icon from '../icons/Icon'
import Logo from '../icons/Logo'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { logout } = useAuth()

  const menuItems = [
    { to: '/home', label: 'Сводка', icon: 'dashboard' },
    { to: '/orders', label: 'Заказы', icon: 'orders' },
    { to: '/all-orders', label: 'Все заказы', icon: 'allOrders' },
    { to: '/inventory', label: 'Инвентаризация', icon: 'inventory' },
  ]

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-yandex-gray-dark text-white
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center justify-center">
            <Logo size={140} className="w-full max-w-[140px]" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                // Close sidebar on mobile after navigation
                if (window.innerWidth < 1024) {
                  onClose()
                }
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-yandex-yellow-dark text-yandex-black'
                    : 'hover:bg-gray-700'
                }`
              }
            >
              <Icon name={item.icon} size={20} className="flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Icon name="logout" size={20} className="flex-shrink-0" />
            <span>Выход</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
