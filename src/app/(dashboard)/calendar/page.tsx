"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { formatINR } from "@/lib/utils";

const CATEGORY_LABEL_MAP: Record<string, string> = {
  gst: "GST",
  vendor_payment: "Vendor Payments",
  customer_invoice: "Customer Invoice Follow-up",
  employee_salary: "Employee Salary",
  office_rent: "Office Rent",
  professional_tax: "Professional Tax",
  tds: "TDS",
  license_renewal: "License Renewal",
  amc_renewal: "AMC Renewal",
  electricity: "Electricity Bill",
  water: "Water Bill",
  gas: "Gas Booking",
  mobile: "Mobile Recharge",
  broadband: "Broadband",
  ott: "OTT Subscription",
  school_fees: "School Fees",
  property_tax: "Property Tax",
  passport: "Passport Renewal",
  vehicle_service: "Vehicle Service",
  credit_card: "Credit Card",
  emi: "EMI",
  home_loan: "Home Loan",
  personal_loan: "Personal Loan",
  lic: "LIC Premium",
  health_insurance: "Health Insurance",
  car_insurance: "Car Insurance",
  sip: "SIP",
  fixed_deposit: "Fixed Deposit",
  income_tax: "Income Tax",
};

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const reminders = useReminderStore((state) => state.reminders);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const prevMonthTotalDays = new Date(year, month, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => {
    const today = new Date();
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const gridCells = [];

  // Empty cells for previous month
  for (let i = firstDayIndex; i > 0; i--) {
    gridCells.push(
      <div key={`prev-${i}`} className="calendar-day inactive">
        <span className="calendar-day-number">{prevMonthTotalDays - i + 1}</span>
      </div>
    );
  }

  // Days of current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dayDate = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    const dayReminders = reminders.filter((r) => r.dueDate === dateStr);

    const isSelected = selectedDate.toDateString() === dayDate.toDateString();

    let cellClass = "calendar-day";
    if (isSelected) cellClass += " today";

    gridCells.push(
      <div
        key={`day-${d}`}
        className={cellClass}
        onClick={() => setSelectedDate(dayDate)}
      >
        <span className="calendar-day-number">{d}</span>
        {dayReminders.length > 0 && (
          <div className="calendar-day-events">
            {dayReminders.map((r) => {
              let dotColor = "var(--success)";
              if (r.module === "finance") dotColor = "var(--warning)";
              else if (r.module === "business") dotColor = "var(--primary)";
              return <span key={r.id} className="calendar-event-dot" style={{ backgroundColor: dotColor }} title={r.title}></span>;
            })}
          </div>
        )}
      </div>
    );
  }

  const totalCells = firstDayIndex + daysInMonth;
  const remainingCells = 42 - totalCells;

  // Fill next month days
  for (let i = 1; i <= remainingCells; i++) {
    gridCells.push(
      <div key={`next-${i}`} className="calendar-day inactive">
        <span className="calendar-day-number">{i}</span>
      </div>
    );
  }

  const selectedDateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
  const selectedReminders = reminders.filter((r) => r.dueDate === selectedDateStr);

  return (
    <section id="view-calendar" className="app-view active">
      <div className="calendar-layout">
        
        {/* Calendar Main Grid */}
        <div className="calendar-container">
          <div className="calendar-header">
            <span className="calendar-month-year" id="calendar-title">
              {monthNames[month]} {year}
            </span>
            <div className="calendar-nav">
              <button className="action-btn" id="calendar-prev-btn" aria-label="Previous Month" onClick={prevMonth}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button className="action-btn" id="calendar-today-btn" style={{ width: "auto", padding: "0 0.5rem", fontSize: "0.8rem", fontWeight: 600 }} onClick={goToToday}>Today</button>
              <button className="action-btn" id="calendar-next-btn" aria-label="Next Month" onClick={nextMonth}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
          
          <div className="calendar-grid-header">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>
          
          <div className="calendar-grid" id="calendar-days-grid">
            {gridCells}
          </div>
        </div>
        
        {/* Calendar Side Panel */}
        <div className="calendar-side-panel">
          <div className="panel-card">
            <div className="panel-header">
              <h2 id="calendar-selected-date-label">
                {selectedDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" })}
              </h2>
            </div>
            <div className="reminders-list" id="calendar-day-alerts-list">
              {selectedReminders.length > 0 ? (
                <>
                  {selectedReminders.map((rem) => {
                    const catLabel = CATEGORY_LABEL_MAP[rem.category] || rem.category;
                    return (
                      <div key={rem.id} className="reminder-card" style={{ padding: "0.75rem" }}>
                        <div className="reminder-main">
                          <div className="reminder-meta">
                            <h4 style={{ fontSize: "0.85rem" }}>{rem.title}</h4>
                            <div className="reminder-details">
                              <span className={`tag-module ${rem.module}`} style={{ fontSize: "0.6rem", padding: "0 0.2rem" }}>{rem.module}</span>
                              <span>{catLabel}</span>
                            </div>
                          </div>
                        </div>
                        <div className="reminder-financial" style={{ marginRight: "0.5rem" }}>
                          <div className="reminder-amount" style={{ fontSize: "0.85rem" }}>{formatINR(rem.amount)}</div>
                        </div>
                      </div>
                    );
                  })}
                  <button
                    className="btn-primary"
                    id="calendar-quick-add-btn"
                    style={{ width: "100%", justifyContent: "center", fontSize: "0.8rem", padding: "0.4rem 1rem", marginTop: "0.75rem" }}
                    onClick={() => useReminderStore.getState().openModal()}
                  >
                    + Add Another Reminder
                  </button>
                </>
              ) : (
                <>
                  <div className="empty-state" style={{ padding: "1.5rem 0.5rem" }}>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "24px", height: "24px", marginBottom: "0.5rem" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p style={{ fontSize: "0.8rem" }}>No reminders due on this date.</p>
                  </div>
                  <button
                    className="btn-primary"
                    id="calendar-quick-add-btn"
                    style={{ width: "100%", justifyContent: "center", fontSize: "0.8rem", padding: "0.4rem 1rem" }}
                    onClick={() => useReminderStore.getState().openModal()}
                  >
                    Add Dues for this Day
                  </button>
                </>
              )}
            </div>
          </div>
          
          <div className="panel-card">
            <h3>Reminder Schedule Rules</h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.5rem", lineHeight: 1.4 }}>
              Alerts are dispatched in advance according to your reminder schedule configurations (e.g. 30, 15, 7, 3, 1 days prior, and due day).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
