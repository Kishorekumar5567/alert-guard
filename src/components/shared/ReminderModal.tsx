"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";

export function ReminderModal() {
  const isModalOpen = useReminderStore((state) => state.isModalOpen);
  const closeModal = useReminderStore((state) => state.closeModal);
  const addReminder = useReminderStore((state) => state.addReminder);
  const plan = useAppStore((state) => state.plan);

  const [title, setTitle] = useState("");
  const [module, setModule] = useState("family");
  const [category, setCategory] = useState("electricity");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [recurrence, setRecurrence] = useState("monthly");
  
  const [channels, setChannels] = useState({
    push: true,
    email: false,
    whatsapp: false,
    sms: false,
  });

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const activeChannels = Object.entries(channels)
      .filter(([, active]) => active)
      .map(([key]) => key);

    const payload = {
      title,
      module: module as "business" | "family" | "finance",
      category,
      amount: Number(amount),
      dueDate,
      recurrence: recurrence as "none" | "monthly" | "yearly",
      channels: activeChannels as ("push" | "email" | "whatsapp" | "sms")[],
    };

    addReminder(payload);
    showToast("Reminder Created", `Successfully scheduled alert for "${title}"`, "success");
    
    closeModal();
    // Reset
    setTitle("");
    setAmount("");
    setDueDate("");
  };

  return (
    <div className="modal-overlay active" id="reminder-modal">
      <div className="modal-box">
        <div className="modal-header">
          <h3 id="modal-title-text">Create New Reminder</h3>
          <button className="close-modal-btn" id="modal-close-btn" aria-label="Close Dialog" onClick={closeModal}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <form id="reminder-form" onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Title */}
            <div className="form-group">
              <label htmlFor="form-title">Reminder Title *</label>
              <input type="text" id="form-title" className="form-control" placeholder="e.g., Credit Card Bill, Gas Booking" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            {/* Module & Category */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="form-module">Module *</label>
                <select id="form-module" className="form-control" value={module} onChange={e => setModule(e.target.value)} required>
                  <option value="business">Business</option>
                  <option value="family">Family</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="form-category">Category *</label>
                <select id="form-category" className="form-control" value={category} onChange={e => setCategory(e.target.value)} required>
                  <option value="electricity">Electricity Bill</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="emi">EMI</option>
                  <option value="school_fees">School Fees</option>
                  <option value="ott">OTT Subscription</option>
                  <option value="vendor_payment">Vendor Payment</option>
                </select>
              </div>
            </div>

            {/* Amount & Due Date */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="form-amount" id="form-amount-label">Amount (₹) *</label>
                <input type="number" id="form-amount" className="form-control" placeholder="0" min="0" value={amount} onChange={e => setAmount(e.target.value)} required />
              </div>
              <div className="form-group">
                <label htmlFor="form-due-date">Due Date *</label>
                <input type="date" id="form-due-date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
              </div>
            </div>

            {/* Recurrence Option */}
            <div className="form-group">
              <label htmlFor="form-recurrence">Recurrence Cycle</label>
              <select id="form-recurrence" className="form-control" value={recurrence} onChange={e => setRecurrence(e.target.value)}>
                <option value="none">One-time</option>
                <option value="monthly">Monthly (Recurring)</option>
                <option value="yearly">Yearly (Recurring)</option>
              </select>
            </div>

            {/* Reminder Schedule Config */}
            <div className="form-group">
              <label>Reminder Schedule (Days in Advance)</label>
              <div className="form-checkbox-group">
                <label className="checkbox-label"><input type="checkbox" value="30" /> 30 Days</label>
                <label className="checkbox-label"><input type="checkbox" value="15" /> 15 Days</label>
                <label className="checkbox-label"><input type="checkbox" value="7" defaultChecked /> 7 Days</label>
                <label className="checkbox-label"><input type="checkbox" value="3" defaultChecked /> 3 Days</label>
                <label className="checkbox-label"><input type="checkbox" value="1" defaultChecked /> 1 Day</label>
                <label className="checkbox-label"><input type="checkbox" value="0" defaultChecked /> Due Day</label>
              </div>
            </div>

            {/* Notification Channels Config */}
            <div className="form-group">
              <label>Notification Channels</label>
              <div className="form-checkbox-group" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <label className="checkbox-label">
                  <input type="checkbox" checked={channels.push} onChange={e => setChannels(c => ({...c, push: e.target.checked}))} /> Push Alert
                </label>
                
                {plan === "free" ? (
                  <label className="checkbox-label locked" id="lbl-chan-email">
                    <input type="checkbox" disabled /> Email
                    <span className="lock-badge">Prem</span>
                  </label>
                ) : (
                  <label className="checkbox-label" id="lbl-chan-email">
                    <input type="checkbox" checked={channels.email} onChange={e => setChannels(c => ({...c, email: e.target.checked}))} /> Email
                  </label>
                )}

                {plan === "free" ? (
                  <label className="checkbox-label locked" id="lbl-chan-whatsapp">
                    <input type="checkbox" disabled /> WhatsApp
                    <span className="lock-badge">Prem</span>
                  </label>
                ) : (
                  <label className="checkbox-label" id="lbl-chan-whatsapp">
                    <input type="checkbox" checked={channels.whatsapp} onChange={e => setChannels(c => ({...c, whatsapp: e.target.checked}))} /> WhatsApp
                  </label>
                )}

                {plan === "free" || plan === "personal" ? (
                  <label className="checkbox-label locked" id="lbl-chan-sms">
                    <input type="checkbox" disabled /> SMS
                    <span className="lock-badge">Prem</span>
                  </label>
                ) : (
                  <label className="checkbox-label" id="lbl-chan-sms">
                    <input type="checkbox" checked={channels.sms} onChange={e => setChannels(c => ({...c, sms: e.target.checked}))} /> SMS
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn-primary">Save Reminder</button>
          </div>
        </form>
      </div>
    </div>
  );
}
