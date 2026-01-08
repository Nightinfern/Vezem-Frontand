import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface DriverLicenseIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export const DriverLicenseIcon: React.FC<DriverLicenseIconProps> = ({
  width = 24,
  height = 24,
  color = '#1A1A1A',
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7 9H17M7 13H13M7 17H15"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9 5V3C9 2.44772 9.44772 2 10 2H14C14.5523 2 15 2.44772 15 3V5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

