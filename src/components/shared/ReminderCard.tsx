"use client";

import React from "react";
import { Reminder } from "@/types";
import { useReminderStore } from "@/store/reminder.store";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { showToast } from "@/lib/toast";

interface ReminderCardProps {
  reminder: Reminder;
}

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

export function ReminderCard({ reminder }: ReminderCardProps) {
  const deleteReminder = useReminderStore((state) => state.deleteReminder);
  const daysLeft = getDaysDifference(reminder.dueDate);

  let dayText = "";
  let dayClass = "";
  let statusDotColor = "red";

  if (daysLeft === 0) {
    dayText = "🔴 Due Today";
    dayClass = "due-danger";
    statusDotColor = "red";
  } else if (daysLeft === 1) {
    dayText = "🟠 Due Tomorrow";
    dayClass = "due-warn";
    statusDotColor = "orange";
  } else if (daysLeft < 0) {
    dayText = `🔴 Overdue by ${Math.abs(daysLeft)} days`;
    dayClass = "due-danger";
    statusDotColor = "red";
  } else {
    dayText = `🟢 In ${daysLeft} days`;
    dayClass = "";
    statusDotColor = "green";
  }

  const categoryLabel = CATEGORY_LABEL_MAP[reminder.category] || reminder.category;

  const channelsString = reminder.channels
    .map((c) => {
      if (c === "push") return "Push";
      if (c === "email") return "Email";
      if (c === "whatsapp") return "WA";
      if (c === "sms") return "SMS";
      return c;
    })
    .join(", ");

  const handleSimulate = () => {
    let type: "info" | "danger" | "warning" = "info";
    if (daysLeft === 0) type = "danger";
    else if (daysLeft === 1) type = "warning";

    const cleanDayText = dayText.replace("🔴 ", "").replace("🟠 ", "").replace("🟢 ", "");

    showToast(
      `${reminder.title} Alert!`,
      `This is a mock alert for ${reminder.title}. Amount: ${formatINR(reminder.amount)}. Due date: ${new Date(reminder.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} (${cleanDayText}). Sent via Push Notification.`,
      type
    );
  };

  return (
    <div className="reminder-card">
      <div className="reminder-main">
        <span className={`status-dot ${statusDotColor}`}></span>
        <div className="reminder-meta">
          <h4>{reminder.title}</h4>
          <div className="reminder-details">
            <span className={`tag-module ${reminder.module}`}>{reminder.module}</span>
            <span>•</span>
            <span>{categoryLabel}</span>
            <span>•</span>
            <span style={{ fontWeight: 500 }}>Ch: {channelsString}</span>
          </div>
        </div>
      </div>
      <div className="reminder-financial">
        <div className="reminder-amount">{formatINR(reminder.amount)}</div>
        <div className={`reminder-days-left ${dayClass}`}>{dayText}</div>
      </div>
      <div className="reminder-actions">
        <button
          className="action-btn sim-trigger"
          title="Simulate Alert Trigger"
          aria-label="Simulate alert trigger"
          onClick={handleSimulate}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
          </svg>
        </button>
        <button
          className="action-btn edit-trigger"
          title="Edit Reminder"
          aria-label="Edit reminder"
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
          </svg>
        </button>
        <button
          className="action-btn delete-btn"
          title="Delete Reminder"
          aria-label="Delete reminder"
          onClick={() => {
            if (confirm(`Are you sure you want to delete "${reminder.title}"?`)) {
              deleteReminder(reminder.id);
            }
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
