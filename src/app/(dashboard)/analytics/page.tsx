"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/app.store";
import { useReminderStore } from "@/store/reminder.store";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { showToast } from "@/lib/toast";
import { 
  BrainCircuit, 
  TrendingDown, 
  AlertTriangle, 
  Info, 
  CheckCircle2,
  RefreshCw,
  Calculator,
  LayoutList
} from "lucide-react";

function getOffsetDateStr(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

export default function AnalyticsPage() {
  const simBalance = useAppStore((state) => state.simAccountBalance);
  const setSimBalance = useAppStore((state) => state.setSimAccountBalance);
  const [localSimBalance, setLocalSimBalance] = useState(simBalance.toString());
  const reminders = useReminderStore((state) => state.reminders);

  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    dateStr: string;
    outflow: number;
    balance: number;
    activeType: "outflow" | "balance";
  }>({
    visible: false,
    x: 0,
    y: 0,
    dateStr: "",
    outflow: 0,
    balance: 0,
    activeType: "outflow",
  });

  const handleSimulate = () => {
    setSimBalance(Number(localSimBalance));
    showToast("Analysis Complete", "Recalculated payment alerts with simulated balance.", "success");
  };

  const activeReminders = reminders.filter((r) => !r.completed);
  let total7DayOutflow = 0;
  const items7Days: typeof reminders = [];

  activeReminders.forEach((r) => {
    const days = getDaysDifference(r.dueDate);
    if (days >= 0 && days <= 7) {
      total7DayOutflow += Number(r.amount);
      items7Days.push(r);
    }
  });

  const insights: { type: string; title: string; summary: string; description: string }[] = [];

  if (items7Days.length > 1) {
    insights.push({
      type: "info",
      title: "Weekly Outflow Summary",
      summary: `You have ${items7Days.length} payments due this week. Total expected outflow: ${formatINR(total7DayOutflow)}.`,
      description: `Items include: ${items7Days.map((i) => i.title).join(", ")}. Ensure you have sufficient balance ready.`,
    });

    if (total7DayOutflow > simBalance) {
      insights.push({
        type: "danger",
        title: "Liquidity Alert: Low Cash Balance",
        summary: `Expected 7-day payments (${formatINR(total7DayOutflow)}) exceed your simulated bank balance of ${formatINR(simBalance)}!`,
        description: `Consider delaying non-urgent outflows or transferring funds to prevent bounced EMIs or fees.`,
      });
    }
  }

  const dateGroups: Record<string, typeof reminders> = {};
  activeReminders.forEach((r) => {
    if (!dateGroups[r.dueDate]) dateGroups[r.dueDate] = [];
    dateGroups[r.dueDate].push(r);
  });

  Object.keys(dateGroups).forEach((dateStr) => {
    const list = dateGroups[dateStr];
    if (list.length > 1) {
      const sum = list.reduce((acc, r) => acc + Number(r.amount), 0);
      insights.push({
        type: "warning",
        title: `Overlap Alert: ${new Date(dateStr).toLocaleDateString("en-IN")}`,
        summary: `You have ${list.length} payments falling on the same day. Combined total: ${formatINR(sum)}.`,
        description: `Reminders due: ${list.map((r) => `"${r.title}" (${formatINR(r.amount)})`).join(" and ")}. Ensure your account balance covers the aggregate total to avoid late payment risks.`,
      });
    }
  });

  const ottReminders = activeReminders.filter((r) => r.category === "ott");
  if (ottReminders.length > 2) {
    const sum = ottReminders.reduce((acc, r) => acc + Number(r.amount), 0);
    insights.push({
      type: "success",
      title: "Subscription Auditing",
      summary: `You are tracking ${ottReminders.length} active digital subscriptions costing ${formatINR(sum)}/cycle.`,
      description: `Verify that you are actively using ${ottReminders.map((r) => r.title).join(", ")} to avoid paying for idle memberships.`,
    });
  }

  if (insights.length === 0) {
    insights.push({
      type: "success",
      title: "All Clear",
      summary: "No payment overlaps or high weekly outflow clusters detected.",
      description: "Your financial calendar looks balanced. Continue adding your Business, Family, and Finance category reminders to stay organized.",
    });
  }

  // --- SVG CHART GENERATION MATH ---
  const width = 800;
  const height = 300;
  const margin = { top: 40, right: 40, bottom: 40, left: 60 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const daysCount = 7;
  const dates: string[] = [];
  const outflows: number[] = [];
  const balances: number[] = [];

  let currentProjBalance = simBalance;

  for (let i = 0; i < daysCount; i++) {
    const dateStr = getOffsetDateStr(i);
    dates.push(dateStr);

    let dayOutflow = 0;
    activeReminders.forEach((r) => {
      if (r.dueDate === dateStr) {
        dayOutflow += Number(r.amount);
      }
    });

    outflows.push(dayOutflow);
    currentProjBalance -= dayOutflow;
    balances.push(currentProjBalance);
  }

  const maxOutflow = Math.max(...outflows, 1000);
  const maxBalance = Math.max(...balances, 1000);
  let minBalance = Math.min(...balances);
  if (minBalance > 0) minBalance = 0;

  const overallMax = Math.max(maxOutflow, maxBalance);
  const maxYVal = overallMax * 1.15;
  const minYVal = minBalance < 0 ? minBalance * 1.15 : 0;

  const getX = (index: number) => margin.left + (index * innerWidth) / (daysCount - 1);
  const getY = (value: number) => {
    const range = maxYVal - minYVal;
    return margin.top + innerHeight - ((value - minYVal) / range) * innerHeight;
  };

  const yTicks = [];
  for (let i = 0; i <= 4; i++) {
    const val = minYVal + (i * (maxYVal - minYVal)) / 4;
    yTicks.push({ val, y: getY(val) });
  }

  const bottomAxisY = getY(minYVal);
  const zeroBaseY = getY(Math.max(0, minYVal));
  const hasDeficit = balances.some((b) => b < 0);

  const points = balances.map((b, i) => ({ x: getX(i), y: getY(b) }));
  let areaD = `M ${points[0].x} ${zeroBaseY} `;
  points.forEach((p) => {
    areaD += `L ${p.x} ${p.y} `;
  });
  areaD += `L ${points[points.length - 1].x} ${zeroBaseY} Z`;

  let lineD = `M ${points[0].x} ${points[0].y} `;
  for (let i = 1; i < points.length; i++) {
    lineD += `L ${points[i].x} ${points[i].y} `;
  }

  const handleMouseMove = (e: React.MouseEvent, dateStr: string, outflow: number, balance: number, activeType: "outflow" | "balance") => {
    const wrapper = e.currentTarget.closest(".chart-container-wrapper");
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setTooltip({
      visible: true,
      x,
      y,
      dateStr,
      outflow,
      balance,
      activeType,
    });
  };

  const hideTooltip = () => setTooltip({ ...tooltip, visible: false });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Hero */}
      <div className="bg-primary text-primary-foreground rounded-2xl p-8 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none transform translate-x-12 -translate-y-12">
          <BrainCircuit className="w-64 h-64" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Smart Intelligence</h2>
          <p className="text-primary-foreground/80 mb-6 text-lg">
            Alert Guard AI continuously reviews your upcoming payment schedules to analyze liquidity levels, find potential payment conflicts, and alert you of major due date clusters.
          </p>
          <div className="inline-flex items-center gap-4 bg-background/20 backdrop-blur-md border border-background/20 rounded-xl p-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70 mb-1">7-Day Outflow Expected</div>
              <div className="text-3xl font-mono font-bold">{formatINR(total7DayOutflow)}</div>
            </div>
            <TrendingDown className="w-10 h-10 text-primary-foreground/60" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Chart Column */}
        <div className="xl:col-span-2 space-y-8">
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 hover-lift">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold tracking-tight">Projected Cash Flow</h3>
              <div className="flex items-center gap-4 text-xs font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(79,70,229,0.5)]"></span>
                  <span className="text-muted-foreground">Projected Balance</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                  <span className="text-muted-foreground">Daily Outflows</span>
                </div>
              </div>
            </div>

            <div className="chart-container-wrapper relative w-full h-[300px]">
              <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" className="overflow-visible">
                {/* Grid Lines */}
                {yTicks.map((tick, i) => (
                  <g key={`ytick-${i}`}>
                    <line x1={margin.left} y1={tick.y} x2={width - margin.right} y2={tick.y} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
                    <text x={margin.left - 10} y={tick.y + 4} fill="currentColor" opacity="0.5" fontSize="11" textAnchor="end" className="font-mono">
                      {formatINR(tick.val).replace(/\.\d+/, "")}
                    </text>
                  </g>
                ))}

                {/* Zero Line */}
                {minYVal < 0 && (
                  <g>
                    <line x1={margin.left} y1={getY(0)} x2={width - margin.right} y2={getY(0)} stroke="#E11D48" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
                    <text x={width - margin.right} y={getY(0) - 6} fill="#E11D48" fontSize="10" fontWeight="bold" textAnchor="end">
                      Deficit Limit (₹0)
                    </text>
                  </g>
                )}

                {/* Axis Lines */}
                <line x1={margin.left} y1={bottomAxisY} x2={width - margin.right} y2={bottomAxisY} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />

                {/* Bars */}
                {outflows.map((outflow, i) => {
                  if (outflow === 0) return null;
                  const barWidth = 24;
                  const xPos = getX(i) - barWidth / 2;
                  const barY = getY(outflow);
                  const barHeight = Math.max(4, zeroBaseY - barY);
                  const isDanger = balances[i] < 0;

                  return (
                    <rect
                      key={`bar-${i}`}
                      x={xPos}
                      y={barY}
                      width={barWidth}
                      height={barHeight}
                      rx="4"
                      fill={isDanger ? "#E11D48" : "currentColor"}
                      opacity={isDanger ? 0.6 : 0.15}
                      className="transition-all duration-300 cursor-pointer hover:opacity-40"
                      onMouseEnter={(e) => handleMouseMove(e, dates[i], outflow, balances[i], "outflow")}
                      onMouseMove={(e) => handleMouseMove(e, dates[i], outflow, balances[i], "outflow")}
                      onMouseLeave={hideTooltip}
                    />
                  );
                })}

                {/* Area & Line */}
                <path 
                  d={areaD} 
                  fill={hasDeficit ? "url(#dangerGrad)" : "url(#primaryGrad)"} 
                  opacity="0.2" 
                  className="chart-area-anim" 
                />
                <path 
                  d={lineD} 
                  fill="none" 
                  stroke={hasDeficit ? "#E11D48" : "#4F46E5"} 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="chart-line-anim drop-shadow-md" 
                />

                <defs>
                  <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="dangerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E11D48" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Dots */}
                {points.map((p, i) => (
                  <circle
                    key={`dot-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill={balances[i] < 0 ? "#E11D48" : "#4F46E5"}
                    stroke="var(--card)"
                    strokeWidth="2"
                    className="transition-transform duration-200 cursor-pointer hover:scale-150"
                    onMouseEnter={(e) => handleMouseMove(e, dates[i], outflows[i], balances[i], "balance")}
                    onMouseMove={(e) => handleMouseMove(e, dates[i], outflows[i], balances[i], "balance")}
                    onMouseLeave={hideTooltip}
                  />
                ))}

                {/* X-axis Labels */}
                {dates.map((d, i) => {
                  let displayStr = "";
                  if (i === 0) displayStr = "Today";
                  else if (i === 1) displayStr = "Tomorrow";
                  else {
                    displayStr = new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
                  }
                  return (
                    <text key={`xlab-${i}`} x={getX(i)} y={bottomAxisY + 24} fill="currentColor" opacity="0.6" fontSize="12" fontWeight="500" textAnchor="middle">
                      {displayStr}
                    </text>
                  );
                })}
              </svg>

              {/* Interactive Tooltip */}
              <div
                className={`absolute z-50 pointer-events-none transition-all duration-200 ${tooltip.visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                style={{ 
                  left: tooltip.x, 
                  top: tooltip.y - 120,
                  transform: `translateX(-50%)`
                }}
              >
                <div className="glass p-3 rounded-lg shadow-xl min-w-[200px] border border-border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 pb-2 border-b border-border">
                    {tooltip.visible && new Date(tooltip.dateStr).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
                  </div>
                  <div className="flex justify-between items-center mb-1 text-sm">
                    <span className="text-muted-foreground">Outflow</span>
                    <span className={`font-mono font-medium ${tooltip.activeType === 'outflow' ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {formatINR(tooltip.outflow)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Balance</span>
                    <span className={`font-mono font-bold ${tooltip.balance < 0 ? 'text-destructive' : tooltip.activeType === 'balance' ? 'text-primary' : 'text-foreground'}`}>
                      {formatINR(tooltip.balance)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column */}
        <div className="space-y-6">
          
          {/* Engine Simulator */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 hover-lift">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <Calculator className="w-5 h-5" />
              <h3 className="text-lg font-semibold tracking-tight text-foreground">Balance Simulator</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Adjust your expected balance to see how AI recommendations respond to liquidity changes.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Simulated Cash (₹)</label>
                <input
                  type="number"
                  value={localSimBalance}
                  onChange={(e) => setLocalSimBalance(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                />
              </div>
              <button 
                onClick={handleSimulate}
                className="w-full py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg flex items-center justify-center gap-2 hover-lift shadow-sm transition-all"
              >
                <RefreshCw className="w-4 h-4" /> Run Simulation
              </button>
            </div>
          </div>

          {/* AI Insights Feed */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 flex-1 hover-lift">
            <h3 className="text-lg font-semibold tracking-tight mb-4">Advisory Insights</h3>
            <div className="space-y-4">
              {insights.map((ins, idx) => {
                let Icon = Info;
                let colorClass = "text-blue-500 bg-blue-500/10 border-blue-500/20";
                if (ins.type === "danger") {
                  Icon = AlertTriangle;
                  colorClass = "text-destructive bg-destructive/10 border-destructive/20";
                } else if (ins.type === "warning") {
                  Icon = AlertTriangle;
                  colorClass = "text-amber-500 bg-amber-500/10 border-amber-500/20";
                } else if (ins.type === "success") {
                  Icon = CheckCircle2;
                  colorClass = "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
                }

                return (
                  <div key={idx} className={`p-4 rounded-xl border ${colorClass} bg-opacity-50`}>
                    <div className="flex gap-3">
                      <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold tracking-tight mb-1">{ins.title}</h4>
                        <p className="text-xs font-medium mb-1 opacity-90">{ins.summary}</p>
                        <p className="text-xs opacity-75 leading-relaxed">{ins.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
