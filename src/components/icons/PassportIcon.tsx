import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface PassportIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export const PassportIcon: React.FC<PassportIconProps> = ({
  width = 24,
  height = 24,
  color = '#1A1A1A',
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Rect
        x="4"
        y="3"
        width="16"
        height="18"
        rx="2"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8 7H16M8 11H16M8 15H12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 3V7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 9C6 9.55228 6.44772 10 7 10H9C9.55228 10 10 9.55228 10 9V7C10 6.44772 9.55228 6 9 6H7C6.44772 6 6 6.44772 6 7V9Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

