import React from 'react';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

export default function Sparkline({ pctChange, width = 80, height = 30 }) {
  const val = parseFloat(pctChange) || 0;
  const isPositive = val >= 0;
  const strokeColor = isPositive ? '#4AFF4A' : '#FF4A4A'; 

  
  const magnitude = Math.max(0.1, Math.min(1.0, Math.abs(val) / 3));

  
  const yStart = isPositive ? height - 6 : 6;
  const yEnd = isPositive 
    ? height - 6 - (height - 12) * magnitude 
    : 6 + (height - 12) * magnitude;

  
  const cp1y = isPositive ? yStart - 3 * magnitude : yStart + 3 * magnitude;
  const cp2y = isPositive ? yStart - 11 * magnitude : yStart + 11 * magnitude;
  const cp3y = isPositive ? yStart - 7 * magnitude : yStart + 7 * magnitude;
  const cp4y = isPositive ? yStart - 18 * magnitude : yStart + 18 * magnitude;

  const path = `M 0,${yStart.toFixed(1)} 
                C ${(width * 0.25).toFixed(1)},${cp1y.toFixed(1)} ${(width * 0.4).toFixed(1)},${cp2y.toFixed(1)} ${(width * 0.5).toFixed(1)},${cp3y.toFixed(1)} 
                S ${(width * 0.75).toFixed(1)},${cp4y.toFixed(1)} ${width},${yEnd.toFixed(1)}`;

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id="sparklineGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor="#3897FC" />
          <Stop offset="100%" stopColor={strokeColor} />
        </LinearGradient>
      </Defs>
      <Path
        d={path}
        fill="none"
        stroke="url(#sparklineGrad)"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
