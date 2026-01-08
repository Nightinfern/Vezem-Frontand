import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

interface AttachmentIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export const AttachmentIcon: React.FC<AttachmentIconProps> = ({
  width = 24,
  height = 24,
  color = '#666',
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59723 21.9983 8.005 21.9983C6.41277 21.9983 4.88582 21.3658 3.76 20.24C2.63418 19.1142 2.00171 17.5872 2.00171 15.995C2.00171 14.4028 2.63418 12.8758 3.76 11.75L12.95 2.56C13.7006 1.80944 14.7185 1.3877 15.78 1.3877C16.8415 1.3877 17.8594 1.80944 18.61 2.56C19.3606 3.31056 19.7823 4.32845 19.7823 5.39C19.7823 6.45155 19.3606 7.46944 18.61 8.22L9.41 17.41C9.03482 17.7852 8.53074 17.9961 8.005 17.9961C7.47926 17.9961 6.97518 17.7852 6.6 17.41C6.22482 17.0348 6.01392 16.5307 6.01392 16.005C6.01392 15.4793 6.22482 14.9752 6.6 14.6L15.07 6.13"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

