import React from 'react'

interface LogoProps {
  className?: string
  size?: number
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 140 }) => {
  return (
    <svg
      width={size}
      height={(size * 40) / 120}
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Грузовик - улучшенный дизайн */}
      <g>
        {/* Кабина грузовика */}
        <rect
          x="4"
          y="14"
          width="9"
          height="9"
          rx="0.8"
          fill="#FFC107"
          stroke="#000"
          strokeWidth="0.8"
        />
        {/* Окно кабины */}
        <rect
          x="5.5"
          y="15.5"
          width="6"
          height="4.5"
          rx="0.4"
          fill="#1A1A1A"
        />
        {/* Отражение на окне */}
        <rect
          x="6"
          y="16"
          width="2"
          height="3.5"
          rx="0.2"
          fill="#4A4A4A"
          opacity="0.5"
        />
        {/* Капот */}
        <rect
          x="13"
          y="16"
          width="3"
          height="7"
          rx="0.3"
          fill="#FFDB4D"
          stroke="#000"
          strokeWidth="0.8"
        />
        {/* Кузов грузовика */}
        <rect
          x="16"
          y="14"
          width="11"
          height="11"
          rx="1"
          fill="#FFDB4D"
          stroke="#000"
          strokeWidth="0.8"
        />
        {/* Дверь кабины */}
        <line
          x1="8.5"
          y1="14"
          x2="8.5"
          y2="23"
          stroke="#000"
          strokeWidth="0.6"
        />
        {/* Декоративные линии на кузове */}
        <line
          x1="19"
          y1="16"
          x2="19"
          y2="24"
          stroke="#000"
          strokeWidth="0.5"
          opacity="0.4"
        />
        <line
          x1="23"
          y1="16"
          x2="23"
          y2="24"
          stroke="#000"
          strokeWidth="0.5"
          opacity="0.4"
        />
        {/* Переднее колесо */}
        <circle
          cx="9"
          cy="27"
          r="3.8"
          fill="#000"
        />
        <circle
          cx="9"
          cy="27"
          r="2.2"
          fill="#FFDB4D"
        />
        <circle
          cx="9"
          cy="27"
          r="1"
          fill="#000"
        />
        {/* Заднее колесо */}
        <circle
          cx="21"
          cy="27"
          r="3.8"
          fill="#000"
        />
        <circle
          cx="21"
          cy="27"
          r="2.2"
          fill="#FFDB4D"
        />
        <circle
          cx="21"
          cy="27"
          r="1"
          fill="#000"
        />
        {/* Фары */}
        <circle
          cx="4"
          cy="19"
          r="1.2"
          fill="#FFDB4D"
          stroke="#000"
          strokeWidth="0.5"
        />
        {/* Бампер */}
        <rect
          x="3.5"
          y="25"
          width="3"
          height="1"
          rx="0.2"
          fill="#000"
        />
      </g>

      {/* Текст ВЕЗЕМ - стилизованный */}
      <g>
        <text
          x="32"
          y="26"
          fontSize="18"
          fontWeight="600"
          fill="#FFDB4D"
          fontFamily="Arial, sans-serif"
          letterSpacing="2"
        >
          ВЕЗЕМ
        </text>
        {/* Подчеркивание */}
        <path
          d="M 32 30 Q 50 32 76 30"
          stroke="#FFDB4D"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export default Logo
