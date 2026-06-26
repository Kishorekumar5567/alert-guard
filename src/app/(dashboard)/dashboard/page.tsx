"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { useAppStore } from "@/store/app.store";
import { ReminderCard } from "@/components/shared/ReminderCard";
import { formatINR, getDaysDifference } from "@/lib/utils";

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const reminders = useReminderStore((state) => state.reminders);
  const plan = useAppStore((state) => state.plan);
  const simBalance = useAppStore((state) => state.simAccountBalance);

  let totalOutflow = 0;
  let dueTodayCount = 0;
  let upcomingCount = 0;

  reminders.forEach((rem) => {
    if (!rem.completed) {
      totalOutflow += Number(rem.amount);
    }
    const daysLeft = getDaysDifference(rem.dueDate);
    if (daysLeft === 0) {
      dueTodayCount++;
    } else if (daysLeft > 0 && daysLeft <= 7) {
      upcomingCount++;
    }
  });

  let filteredReminders = reminders;
  if (activeFilter !== "all") {
    filteredReminders = reminders.filter((r) => r.module === activeFilter);
  }

  filteredReminders.sort((a, b) => {
    const diffA = getDaysDifference(a.dueDate);
    const diffB = getDaysDifference(b.dueDate);
    if (diffA !== diffB) return diffA - diffB;
    return a.title.localeCompare(b.title);
  });

  const todayItems = filteredReminders.filter((r) => getDaysDifference(r.dueDate) === 0);
  const upcomingItems = filteredReminders.filter((r) => getDaysDifference(r.dueDate) > 0);

  const activeReminders = reminders.filter(r => !r.completed);
  let total7DayOutflow = 0;
  const items7Days: typeof reminders = [];
  
  activeReminders.forEach(r => {
      const days = getDaysDifference(r.dueDate);
      if (days >= 0 && days <= 7) {
          total7DayOutflow += Number(r.amount);
          items7Days.push(r);
      }
  });

  let aiTeaser = "No critical cashflow alerts this week. Keep tracking your reminders!";
  if (items7Days.length > 1) {
    if (total7DayOutflow > simBalance) {
      aiTeaser = `Liquidity Alert: Expected 7-day payments (${formatINR(total7DayOutflow)}) exceed your simulated bank balance of ${formatINR(simBalance)}!`;
    } else {
      aiTeaser = `You have ${items7Days.length} payments due this week. Total expected outflow: ${formatINR(total7DayOutflow)}.`;
    }
  } else if (items7Days.length === 1) {
    aiTeaser = `${items7Days[0].title} is due within 7 days. Amount: ${formatINR(items7Days[0].amount)}.`;
  }

  return (
    <section id="view-dashboard" className="app-view active">
      {/* KPI Statistics */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon-container" style={{ backgroundColor: "var(--primary-glow)", color: "var(--primary)" }}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div className="kpi-info">
            <p>Monthly Outflow</p>
            <h3 id="stat-total-outflow">{formatINR(totalOutflow)}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-container" style={{ backgroundColor: "var(--danger-bg)", color: "var(--danger)" }}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>
          <div className="kpi-info">
            <p>Alerts Due Today</p>
            <h3 id="stat-due-today">{dueTodayCount}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-container" style={{ backgroundColor: "var(--warning-bg)", color: "var(--warning)" }}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div className="kpi-info">
            <p>Upcoming Dues</p>
            <h3 id="stat-upcoming">{upcomingCount}</h3>
          </div>
        </div>
      </div>

      {/* Quick Module Filters */}
      <div className="module-filters">
        <button className={`filter-tab ${activeFilter === "all" ? "active" : ""}`} onClick={() => setActiveFilter("all")}>All Modules</button>
        <button className={`filter-tab ${activeFilter === "business" ? "active" : ""}`} onClick={() => setActiveFilter("business")}>Business</button>
        <button className={`filter-tab ${activeFilter === "family" ? "active" : ""}`} onClick={() => setActiveFilter("family")}>Family</button>
        <button className={`filter-tab ${activeFilter === "finance" ? "active" : ""}`} onClick={() => setActiveFilter("finance")}>Finance</button>
      </div>

      {/* Main Dashboard Panels Grid */}
      <div className="alerts-layout">

        {/* Left Column: Active Alerts */}
        <div className="panel-card">
          <div className="panel-header">
            <h2>Today&apos;s Alerts &amp; Reminders</h2>
            <span className={`reminder-days-left ${dueTodayCount > 0 ? "due-danger" : ""}`} id="today-alerts-count">
              {dueTodayCount} due today
            </span>
          </div>

          <div className="reminders-list" id="today-alerts-list">
            {todayItems.map((rem) => <ReminderCard key={rem.id} reminder={rem} />)}
            {todayItems.length === 0 && <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "1rem 0" }}>No alerts due today.</p>}
          </div>

          <div className="panel-header" style={{ marginTop: "2.5rem" }}>
            <h2>Upcoming Dues</h2>
          </div>

          <div className="reminders-list" id="upcoming-alerts-list">
            {upcomingItems.map((rem) => <ReminderCard key={rem.id} reminder={rem} />)}
            {upcomingItems.length === 0 && <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "1rem 0" }}>No upcoming alerts.</p>}
          </div>
        </div>

        {/* Right Column: Channels & AI Teaser */}
        <div className="right-panel">

          {/* Channels Status */}
          <div className="panel-card">
            <div className="panel-header">
              <h2>Notification Channels</h2>
            </div>
            <div className="channels-grid">
              <div className="channel-card">
                <div className="channel-name">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ color: "var(--primary)" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                  <span>Push Notification</span>
                </div>
                <span className="channel-status active">Active</span>
              </div>
              <div className="channel-card">
                <div className="channel-name">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ color: "var(--success)" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <span>Email Reminder</span>
                </div>
                {plan === "free" ? (
                  <span className="channel-status" id="email-channel-status" style={{ backgroundColor: "var(--border-color)", color: "var(--text-secondary)" }}>Premium Only</span>
                ) : (
                  <span className="channel-status active" id="email-channel-status">Unlocked</span>
                )}
              </div>
              <div className="channel-card">
                <div className="channel-name">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ color: "var(--warning)" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                  <span>WhatsApp Alerts</span>
                </div>
                {plan === "free" ? (
                  <span className="channel-status" id="whatsapp-channel-status" style={{ backgroundColor: "var(--border-color)", color: "var(--text-secondary)" }}>Premium Only</span>
                ) : (
                  <span className="channel-status active" id="whatsapp-channel-status">Unlocked</span>
                )}
              </div>
              <div className="channel-card">
                <div className="channel-name">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ color: "var(--danger)" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                  <span>SMS Alerts</span>
                </div>
                {plan === "free" || plan === "personal" ? (
                  <span className="channel-status" id="sms-channel-status" style={{ backgroundColor: "var(--border-color)", color: "var(--text-secondary)" }}>Premium Only</span>
                ) : (
                  <span className="channel-status active" id="sms-channel-status">Unlocked</span>
                )}
              </div>
            </div>
          </div>

          {/* AI Insight Teaser Card */}
          <div className="ai-insights-teaser">
            <div className="ai-header">
              <span className="ai-badge">AI Assistant</span>
            </div>
            <h3>Smart Cash Flow Alerts</h3>
            <p>AlertHub analyzes your deadlines to spot overlap conflicts and predict cash flow strain.</p>

            <div id="ai-teaser-box" className="ai-insight-box">
              <p>&quot;{aiTeaser}&quot;</p>
            </div>

            <button className="btn-primary" id="jump-to-insights-btn" style={{ background: "white", color: "#1e1b4b", border: "none", fontSize: "0.85rem", width: "100%", justifyContent: "center", boxShadow: "none", marginTop: "0.5rem" }}>
              View All Financial Insights
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
