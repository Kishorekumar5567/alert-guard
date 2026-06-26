"use client";

import React, { useState, useRef, useEffect } from "react";
import { formatINR } from "@/lib/utils";

// Mock data generation based on selected filter
const generateMockData = (filter: string) => {
  if (filter === "This Week") {
    return [
      { date: "Mon", value: 450, fullDate: "Monday" },
      { date: "Tue", value: 120, fullDate: "Tuesday" },
      { date: "Wed", value: 890, fullDate: "Wednesday" },
      { date: "Thu", value: 200, fullDate: "Thursday" },
      { date: "Fri", value: 1150, fullDate: "Friday" },
      { date: "Sat", value: 300, fullDate: "Saturday" },
      { date: "Sun", value: 150, fullDate: "Sunday" },
    ];
  } else if (filter === "This Year") {
    return [
      { date: "Jan", value: 4500, fullDate: "January" },
      { date: "Feb", value: 3200, fullDate: "February" },
      { date: "Mar", value: 8900, fullDate: "March" },
      { date: "Apr", value: 6500, fullDate: "April" },
      { date: "May", value: 7100, fullDate: "May" },
      { date: "Jun", value: 4800, fullDate: "June" },
      { date: "Jul", value: 9200, fullDate: "July" },
      { date: "Aug", value: 5500, fullDate: "August" },
      { date: "Sep", value: 8100, fullDate: "September" },
      { date: "Oct", value: 4900, fullDate: "October" },
      { date: "Nov", value: 11000, fullDate: "November" },
      { date: "Dec", value: 14500, fullDate: "December" },
    ];
  }
  
  // Default: This Month
  return [
    { date: "1 Jun", value: 400, fullDate: "1 Jun 2026" },
    { date: "8 Jun", value: 300, fullDate: "8 Jun 2026" },
    { date: "15 Jun", value: 950, fullDate: "15 Jun 2026" },
    { date: "22 Jun", value: 600, fullDate: "22 Jun 2026" },
    { date: "29 Jun", value: 850, fullDate: "29 Jun 2026" },
  ];
};

export const OutflowTrendChart = () => {
  const [filter, setFilter] = useState("This Month");
  const [data, setData] = useState(generateMockData("This Month"));
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setData(generateMockData(filter));
    setHoveredPoint(null); // Reset hover on filter change
  }, [filter]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const margin = { top: 40, right: 20, bottom: 30, left: 60 };
  const width = dimensions.width || 600;
  const height = dimensions.height || 300;
  
  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = Math.max(0, height - margin.top - margin.bottom);

  // Dynamic scaling based on data
  const maxDataValue = Math.max(...data.map(d => d.value), 100);
  const maxValue = Math.ceil(maxDataValue * 1.2 / 100) * 100; // Give 20% headroom and round up
  
  const yTicks = [0, maxValue * 0.25, maxValue * 0.5, maxValue * 0.75, maxValue];

  const getX = (index: number) => {
    if (data.length === 1) return margin.left + innerWidth / 2;
    return margin.left + (index / (data.length - 1)) * innerWidth;
  };

  const getY = (value: number) => {
    return margin.top + innerHeight - (value / maxValue) * innerHeight;
  };

  // Generate smooth bezier curve path
  const generateSmoothPath = () => {
    if (data.length === 0) return "";
    
    const points = data.map((d, i) => ({ x: getX(i), y: getY(d.value) }));
    
    let path = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2 === points.length ? i + 1 : i + 2];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;

      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const linePath = generateSmoothPath();
  
  const areaPath = linePath 
    ? `${linePath} L ${getX(data.length - 1)} ${margin.top + innerHeight} L ${getX(0)} ${margin.top + innerHeight} Z`
    : "";

  return (
    <div className="bg-card border border-border shadow-sm rounded-2xl flex flex-col h-full min-h-[350px]">
      <div className="flex items-center justify-between p-6 pb-2 border-b border-border/50">
        <h2 className="text-lg font-bold tracking-tight text-foreground">Outflow Trend</h2>
        <select 
          className="bg-secondary/50 border border-border text-foreground text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer font-medium"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="This Week">This Week</option>
          <option value="This Month">This Month</option>
          <option value="This Year">This Year</option>
        </select>
      </div>

      <div ref={containerRef} className="flex-grow relative w-full px-2 pb-2">
        {dimensions.width > 0 && (
          <svg width={width} height={height} style={{ overflow: "visible" }} className="animate-in fade-in duration-500">
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.01} />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Grid lines */}
            {yTicks.map((tick, i) => (
              <g key={`y-${i}`}>
                <line 
                  x1={margin.left} 
                  y1={getY(tick)} 
                  x2={width - margin.right} 
                  y2={getY(tick)} 
                  stroke="currentColor" 
                  strokeOpacity="0.1"
                  strokeWidth="1" 
                  strokeDasharray="4 4"
                />
                <text 
                  x={margin.left - 10} 
                  y={getY(tick) + 4} 
                  fill="currentColor"
                  opacity="0.5"
                  fontSize="11"
                  fontWeight="500"
                  textAnchor="end"
                >
                  {tick === 0 ? '₹0' : `₹${(tick >= 1000 ? (tick/1000).toFixed(1) + 'k' : tick)}`}
                </text>
              </g>
            ))}

            {/* X Axis Labels */}
            {data.map((d, i) => (
              <text 
                key={`x-${i}`}
                x={getX(i)} 
                y={height - margin.bottom + 20} 
                fill="currentColor"
                opacity="0.5"
                fontSize="11"
                fontWeight="500"
                textAnchor="middle"
              >
                {d.date}
              </text>
            ))}

            {/* Area */}
            <path 
              d={areaPath} 
              fill="url(#colorValue)" 
              style={{ transition: "d 0.5s ease-in-out" }}
            />

            {/* Line */}
            <path 
              d={linePath} 
              fill="none" 
              stroke="var(--primary)" 
              strokeWidth="3" 
              style={{ filter: "url(#glow)", transition: "d 0.5s ease-in-out" }}
            />

            {/* Interactive Overlay for Hover */}
            {data.map((d, i) => {
              const x = getX(i);
              const y = getY(d.value);
              const isHovered = hoveredPoint === i;

              return (
                <g key={`point-${i}`}>
                  {/* Invisible rect for easier hovering */}
                  <rect 
                    x={x - (innerWidth / data.length) / 2} 
                    y={margin.top} 
                    width={innerWidth / data.length} 
                    height={innerHeight} 
                    fill="transparent"
                    onMouseEnter={() => setHoveredPoint(i)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    style={{ cursor: 'pointer' }}
                  />
                  
                  {isHovered && (
                    <>
                      {/* Vertical line crosshair */}
                      <line 
                        x1={x} y1={margin.top} x2={x} y2={height - margin.bottom}
                        stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3"
                        opacity={0.5}
                      />
                      
                      {/* Active Point */}
                      <circle cx={x} cy={y} r="5" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" style={{ filter: "url(#glow)" }} />
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        )}
        
        {/* HTML Tooltip */}
        {hoveredPoint !== null && (
          <div 
            className="absolute z-10 pointer-events-none bg-card border border-border shadow-xl rounded-xl p-3 text-center transition-all duration-200 ease-out"
            style={{
              left: `${getX(hoveredPoint)}px`,
              top: `${getY(data[hoveredPoint].value)}px`,
              transform: 'translate(-50%, -120%)',
              minWidth: '130px',
            }}
          >
            <div className="text-xs font-semibold text-primary/80 mb-1">{data[hoveredPoint].fullDate}</div>
            <div className="text-lg font-bold text-foreground">₹{data[hoveredPoint].value.toLocaleString()}</div>
            {/* Arrow down */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-card border-b border-r border-border rotate-45" />
          </div>
        )}
      </div>
    </div>
  );
};
