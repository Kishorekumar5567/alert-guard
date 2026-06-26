"use client";

import React from 'react';

interface SparklineProps {
  data: number[];
  color?: "primary" | "success" | "danger" | "warning";
  className?: string;
}

export function Sparkline({ data, color = "primary", className = "" }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const width = 100;
  const height = 30;
  const max = Math.max(...data, 1); // Avoid division by zero
  const min = Math.min(...data, 0);
  const range = max - min;

  const getX = (index: number) => (index / (data.length - 1)) * width;
  const getY = (value: number) => height - ((value - min) / range) * height;

  const points = data.map((val, i) => `${getX(i)},${getY(val)}`).join(" ");

  // Color mapping
  let strokeColor = "#4F46E5"; // Primary
  let fillGradient = "url(#sparkline-primary)";
  
  if (color === "success") {
    strokeColor = "#10B981"; // Emerald
    fillGradient = "url(#sparkline-success)";
  } else if (color === "danger") {
    strokeColor = "#EF4444"; // Red
    fillGradient = "url(#sparkline-danger)";
  } else if (color === "warning") {
    strokeColor = "#F59E0B"; // Amber
    fillGradient = "url(#sparkline-warning)";
  }

  // Generate SVG path for area fill
  const areaPath = `M 0,${height} L ${points} L ${width},${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full h-full overflow-visible ${className}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkline-primary" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sparkline-success" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sparkline-danger" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sparkline-warning" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={fillGradient} />
      <polyline points={points} fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
