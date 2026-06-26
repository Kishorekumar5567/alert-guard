"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/app.store";
import { useReminderStore } from "@/store/reminder.store";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { showToast } from "@/lib/toast";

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
    showToast("AI Audit Complete", "Recalculated payment alerts with simulated account balance.", "success");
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
  const height = 250;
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
    <section id="view-insights" className="app-view active">
      <div className="insights-header-card">
        <div className="insights-header-info">
          <h2>Smart AI Outflow Analysis</h2>
          <p>AlertHub AI continuously reviews your upcoming payment schedules to analyze liquidity levels, find potential payment conflicts, and alert you of major due date clusters.</p>
        </div>
        <div className="insights-header-visual">
          <div className="num" id="ai-est-outflow">{formatINR(total7DayOutflow)}</div>
          <div className="lbl">7-Day Outflow Expected</div>
        </div>
      </div>

      <div className="panel-card insights-chart-card">
        <div className="panel-header">
          <h2>7-Day Outflow &amp; Projected Cash Flow</h2>
          <div className="chart-legend">
            <div className="legend-item">
              <span className="legend-dot balance"></span>
              <span>Projected Balance</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot outflow"></span>
              <span>Daily Outflows</span>
            </div>
          </div>
        </div>
        <div className="chart-container-wrapper" style={{ position: "relative" }}>
          <svg id="insights-flow-chart" viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
            {/* Grid Lines */}
            {yTicks.map((tick, i) => (
              <g key={`ytick-${i}`}>
                <line x1={margin.left} y1={tick.y} x2={width - margin.right} y2={tick.y} className="chart-grid-line" />
                <text x={margin.left - 10} y={tick.y + 4} className="chart-label" style={{ textAnchor: "end" }}>
                  {formatINR(tick.val).replace(/\.\d+/, "")}
                </text>
              </g>
            ))}

            {/* Zero Line */}
            {minYVal < 0 && (
              <g>
                <line x1={margin.left} y1={getY(0)} x2={width - margin.right} y2={getY(0)} className="chart-zero-line" />
                <text x={width - margin.right} y={getY(0) - 6} className="chart-label" style={{ textAnchor: "end", fill: "var(--danger)", fontWeight: 700, fontSize: "0.65rem" }}>
                  Deficit Limit (₹0)
                </text>
              </g>
            )}

            {/* Axis Lines */}
            <line x1={margin.left} y1={bottomAxisY} x2={width - margin.right} y2={bottomAxisY} className="chart-axis-line" />
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={bottomAxisY} className="chart-axis-line" />

            {/* Bars */}
            {outflows.map((outflow, i) => {
              if (outflow === 0) return null;
              const barWidth = 26;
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
                  className={`chart-bar ${isDanger ? "danger" : ""}`}
                  onMouseEnter={(e) => handleMouseMove(e, dates[i], outflow, balances[i], "outflow")}
                  onMouseMove={(e) => handleMouseMove(e, dates[i], outflow, balances[i], "outflow")}
                  onMouseLeave={hideTooltip}
                />
              );
            })}

            {/* Area & Line */}
            <path d={areaD} className={`chart-area ${hasDeficit ? "danger" : ""}`} />
            <path d={lineD} className={`chart-line ${hasDeficit ? "danger" : ""}`} style={{ strokeDashoffset: "0" }} />

            {/* Dots */}
            {points.map((p, i) => (
              <circle
                key={`dot-${i}`}
                cx={p.x}
                cy={p.y}
                r="5"
                className={`chart-dot ${balances[i] < 0 ? "danger" : ""}`}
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
                <text key={`xlab-${i}`} x={getX(i)} y={bottomAxisY + 22} className="chart-label x-axis">
                  {displayStr}
                </text>
              );
            })}
          </svg>

          {/* Tooltip */}
          <div
            className={`chart-tooltip ${tooltip.visible ? "active" : ""}`}
            id="chart-tooltip"
            style={{ position: "absolute", pointerEvents: "none", left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.visible && (
              <>
                <div className="tooltip-date">
                  {new Date(tooltip.dateStr).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                </div>
                <div className="tooltip-row" style={{ fontWeight: tooltip.activeType === "outflow" ? 700 : "normal" }}>
                  <span className="tooltip-label">Daily Outflow:</span>
                  <span className={`tooltip-value outflow-val ${tooltip.balance < 0 ? "danger" : ""}`}>{formatINR(tooltip.outflow)}</span>
                </div>
                <div className="tooltip-row" style={{ fontWeight: tooltip.activeType === "balance" ? 700 : "normal" }}>
                  <span className="tooltip-label">Projected Balance:</span>
                  <span className={`tooltip-value balance-val ${tooltip.balance < 0 ? "danger" : ""}`}>{formatINR(tooltip.balance)}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="insights-grid">
        <div className="insights-column">
          <div className="panel-card">
            <div className="panel-header">
              <h2>AI Insights &amp; Cash Flow Advisory</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }} id="insights-card-container">
              {insights.map((ins, idx) => (
                <div key={idx} className={`insight-item-card insight-${ins.type}`}>
                  <div className={`insight-item-icon ${ins.type === "danger" ? "danger" : ins.type === "warning" ? "warning" : ins.type === "success" ? "success" : "primary"}`}>
                    {ins.type === "danger" && <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>}
                    {ins.type === "warning" && <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>}
                    {ins.type === "success" && <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                    {ins.type === "info" && <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                  </div>
                  <div className="insight-item-content">
                    <h4>{ins.title}</h4>
                    <p style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.25rem" }}>{ins.summary}</p>
                    <p>{ins.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="insights-column">
          <div className="panel-card">
            <h3>AI Insight Engine Simulator</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", margin: "0.5rem 0 1rem 0", lineHeight: 1.4 }}>
              Toggle filters or update details in the app to see how AI recommendations change. Use the sandbox below to simulate alerts manually.
            </p>

            <div className="form-group">
              <label htmlFor="sim-weekly-cash" id="sim-weekly-cash-label">Simulate Weekly Account Balance (₹)</label>
              <input
                type="number"
                id="sim-weekly-cash"
                className="form-control"
                value={localSimBalance}
                onChange={(e) => setLocalSimBalance(e.target.value)}
              />
            </div>

            <button className="btn-primary" id="btn-recalc-ai-insights" style={{ width: "100%", justifyContent: "center" }} onClick={handleSimulate}>
              Re-run AI Analytics
            </button>
          </div>

          <div className="panel-card">
            <h3>Development Roadmap</h3>
            <div className="roadmap-timeline">
              <div className="roadmap-node completed">
                <div className="roadmap-card">
                  <h4>Phase 1: Foundation</h4>
                  <ul>
                    <li className="checked">Account Login Mockup</li>
                    <li className="checked">Modular Alert Dashboard</li>
                    <li className="checked">Add Reminders Engine</li>
                  </ul>
                </div>
              </div>
              <div className="roadmap-node active">
                <div className="roadmap-card">
                  <h4>Phase 2: Enhanced Reminders</h4>
                  <ul>
                    <li className="checked">Email Alert Delivery Mock</li>
                    <li className="checked">Global Fuzzy Search Filters</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
