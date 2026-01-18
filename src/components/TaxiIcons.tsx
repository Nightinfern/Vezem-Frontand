import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

type IconProps = {
  size?: number;
  color?: string;
};

export const TaxiMenuIcon = ({ size = 24, color = '#111111' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="6" width="18" height="2" rx="1" fill={color} />
    <Rect x="3" y="11" width="18" height="2" rx="1" fill={color} />
    <Rect x="3" y="16" width="18" height="2" rx="1" fill={color} />
  </Svg>
);

export const TaxiLocateIcon = ({ size = 22, color = '#1A1A1A' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="12" r="3.5" fill={color} />
    <Path
      d="M12 2.5V6.2M12 17.8V21.5M2.5 12H6.2M17.8 12H21.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </Svg>
);

export const TaxiChevronDownIcon = ({
  size = 18,
  color = '#8A8A8A',
}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M6 9.5L12 15.5L18 9.5"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const IntercityIcon = ({ size = 32, color = '#111111' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Path
      d="M8 22C8 17.6 11.1 15 14.8 15C18.5 15 21.6 17.6 21.6 22C21.6 26.3 14.8 30 14.8 30C14.8 30 8 26.3 8 22Z"
      stroke={color}
      strokeWidth="1.6"
      fill="none"
    />
    <Circle cx="14.8" cy="22" r="2.6" fill={color} />
    <Path
      d="M24.5 6.8C24.5 4 22.5 2.3 20 2.3C17.5 2.3 15.5 4 15.5 6.8C15.5 9.6 20 12 20 12C20 12 24.5 9.6 24.5 6.8Z"
      stroke={color}
      strokeWidth="1.6"
      fill="none"
    />
    <Circle cx="20" cy="6.8" r="2" fill={color} />
    <Path
      d="M8 8.5H13M18 16L24.5 11"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </Svg>
);

export const TaxiDestinationIcon = ({
  size = 22,
  color = '#111111',
}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2.5C8.7 2.5 6 5.1 6 8.4C6 12.5 12 20.5 12 20.5C12 20.5 18 12.5 18 8.4C18 5.1 15.3 2.5 12 2.5Z"
      stroke={color}
      strokeWidth="1.6"
    />
    <Circle cx="12" cy="8.5" r="2.4" fill={color} />
    <Path
      d="M4 21.5H20"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </Svg>
);

type ServiceIconProps = {
  size?: number;
  color?: string;
  accent?: string;
  variant?: 'standard' | 'express' | 'cargo';
};

export const TaxiServiceIcon = ({
  size = 36,
  color = '#1A1A1A',
  accent = '#FF3B30',
  variant = 'standard',
}: ServiceIconProps) => {
  if (variant === 'cargo') {
    return (
      <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <Rect x="4" y="11" width="18" height="10" rx="2" fill={color} />
        <Rect x="22" y="13" width="10" height="8" rx="2" fill={color} />
        <Rect x="7" y="9" width="8" height="4" rx="1.5" fill={accent} />
        <Circle cx="11" cy="24.5" r="3.2" fill={color} />
        <Circle cx="27" cy="24.5" r="3.2" fill={color} />
      </Svg>
    );
  }

  if (variant === 'express') {
    return (
      <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <Path
          d="M7 20H18L23 14H30C31.1 14 32 14.9 32 16V22C32 23.1 31.1 24 30 24H7"
          fill={color}
        />
        <Path
          d="M18 20H7C5.9 20 5 19.1 5 18V15C5 13.9 5.9 13 7 13H19"
          fill={color}
        />
        <Circle cx="12" cy="26" r="3" fill={color} />
        <Circle cx="26" cy="26" r="3" fill={color} />
        <Path
          d="M9 10L13 7M13 10L17 7"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Rect x="6" y="14" width="20" height="8" rx="2" fill={color} />
      <Rect x="12" y="10" width="10" height="6" rx="2" fill={color} />
      <Circle cx="12" cy="24.5" r="3" fill={color} />
      <Circle cx="24" cy="24.5" r="3" fill={color} />
      <Rect x="8" y="16" width="6" height="3" rx="1.5" fill={accent} />
    </Svg>
  );
};
