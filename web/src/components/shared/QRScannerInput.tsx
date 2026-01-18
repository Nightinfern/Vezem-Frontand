import { useRef, useEffect } from 'react'
import Icon from '../icons/Icon'

interface QRScannerInputProps {
  value: string
  onChange: (value: string) => void
  onScan?: (barcode: string) => void
  placeholder?: string
}

const QRScannerInput: React.FC<QRScannerInputProps> = ({
  value,
  onChange,
  onScan,
  placeholder = 'Введите ШК',
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const lastScanTime = useRef<number>(0)

  useEffect(() => {
    // Auto-focus on mount
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    onChange(newValue)

    // Detect rapid input (likely from scanner)
    const now = Date.now()
    if (now - lastScanTime.current < 100 && newValue.length > 5) {
      if (onScan) {
        onScan(newValue)
      }
    }
    lastScanTime.current = now
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value) {
      if (onScan) {
        onScan(value)
      }
    }
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className="w-full px-5 py-3.5 pr-12 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yandex-yellow focus:border-transparent text-gray-900 placeholder-gray-400 shadow-sm hover:border-gray-300 transition-colors"
      />
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <Icon name="barcode" size={20} className="text-gray-400" />
      </div>
    </div>
  )
}

export default QRScannerInput
