"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { Reminder } from "@/types";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { showToast } from "@/lib/toast";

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

export default function RemindersPage() {
  const [filterModule, setFilterModule] = useState("all");
  const [filterSchedule, setFilterSchedule] = useState("all");

  const reminders = useReminderStore((state) => state.reminders);
  const deleteReminder = useReminderStore((state) => state.deleteReminder);
  const searchQuery = useReminderStore((state) => state.searchQuery).toLowerCase();

  let list = reminders;

  if (filterModule !== "all") {
    list = list.filter((r) => r.module === filterModule);
  }

  if (filterSchedule === "today") {
    list = list.filter((r) => getDaysDifference(r.dueDate) === 0);
  } else if (filterSchedule === "soon") {
    list = list.filter((r) => {
      const diff = getDaysDifference(r.dueDate);
      return diff >= 0 && diff <= 7;
    });
  } else if (filterSchedule === "month") {
    const today = new Date();
    list = list.filter((r) => {
      const d = new Date(r.dueDate);
      return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    });
  }

  if (searchQuery.trim() !== "") {
    list = list.filter((r) => {
      const catLabel = CATEGORY_LABEL_MAP[r.category] || "";
      return (
        r.title.toLowerCase().includes(searchQuery) ||
        catLabel.toLowerCase().includes(searchQuery) ||
        r.module.toLowerCase().includes(searchQuery)
      );
    });
  }

  list.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <section id="view-reminders" className="app-view active">
      <div className="reminders-toolbar">
        <div className="filter-controls">
          <select
            id="reminder-filter-module"
            className="select-custom"
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
          >
            <option value="all">All Modules</option>
            <option value="business">Business</option>
            <option value="family">Family</option>
            <option value="finance">Finance</option>
          </select>

          <select
            id="reminder-filter-schedule"
            className="select-custom"
            value={filterSchedule}
            onChange={(e) => setFilterSchedule(e.target.value)}
          >
            <option value="all">All Schedules</option>
            <option value="today">Due Today</option>
            <option value="soon">Due in 7 Days</option>
            <option value="month">Due this Month</option>
          </select>
        </div>

        <button className="btn-primary" id="btn-add-reminder-toolbar" onClick={() => useReminderStore.getState().openModal()}>
          Add New Reminder
        </button>
      </div>

      <div className="reminders-table-container">
        <table className="reminders-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Reminder Name</th>
              <th>Category</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Active Channels</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="reminders-table-body">
            {list.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-state" style={{ textAlign: "center" }}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "36px", height: "36px", marginBottom: "0.5rem" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <p>No reminders match the selected criteria.</p>
                </td>
              </tr>
            ) : (
              list.map((rem: Reminder) => {
                const daysLeft = getDaysDifference(rem.dueDate);
                let statusLight = "green";
                let statusText = "Upcoming";
                if (daysLeft < 0) {
                  statusLight = "red";
                  statusText = "Overdue";
                } else if (daysLeft === 0) {
                  statusLight = "red";
                  statusText = "Due Today";
                } else if (daysLeft === 1) {
                  statusLight = "orange";
                  statusText = "Due Tomorrow";
                }

                const catLabel = CATEGORY_LABEL_MAP[rem.category] || rem.category;

                const formattedDate = new Date(rem.dueDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });

                return (
                  <tr key={rem.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span className={`status-dot ${statusLight}`}></span>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>{statusText}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{rem.title}</div>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem", alignItems: "flex-start" }}>
                        <span className={`tag-module ${rem.module}`} style={{ fontSize: "0.6rem" }}>{rem.module}</span>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{catLabel}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: "0.9rem" }}>{formattedDate}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                        {daysLeft === 0 ? "Due Today" : daysLeft > 0 ? `${daysLeft} days left` : `${Math.abs(daysLeft)} days overdue`}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>{formatINR(rem.amount)}</div>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
                        {rem.channels.map((c) => (
                          <span
                            key={c}
                            style={{
                              fontSize: "0.75rem",
                              backgroundColor: "var(--bg-tertiary)",
                              padding: "0.15rem 0.4rem",
                              borderRadius: "4px",
                              border: "1px solid var(--border-color)",
                              textTransform: "capitalize",
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "0.25rem" }}>
                        <button
                          className="action-btn sim-trigger"
                          title="Simulate alert delivery"
                          aria-label="Simulate alert delivery"
                          onClick={() => {
                            let toastType: "info" | "warning" | "danger" | "success" = "info";
                            const dL = getDaysDifference(rem.dueDate);
                            if (dL === 0) toastType = "danger";
                            else if (dL === 1) toastType = "warning";
                            showToast(`${rem.title} Reminder`, `Mock notification sent: ${rem.title} of ${formatINR(rem.amount)} is due on ${new Date(rem.dueDate).toLocaleDateString('en-IN')}. Channels active: ${rem.channels.join(', ')}.`, toastType);
                          }}
                        >
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        </button>
                        <button className="action-btn edit-trigger" title="Edit reminder" aria-label="Edit reminder">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button
                          className="action-btn delete-btn"
                          title="Delete reminder"
                          aria-label="Delete reminder"
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete "${rem.title}"?`)) {
                              deleteReminder(rem.id);
                            }
                          }}
                        >
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
