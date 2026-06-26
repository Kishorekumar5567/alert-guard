"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";
import { X, Lock } from "lucide-react";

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
    setTitle("");
    setAmount("");
    setDueDate("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-card w-full max-w-2xl border border-border shadow-2xl rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        <div className="flex items-center justify-between p-6 border-b border-border bg-secondary/30">
          <h3 className="text-xl font-bold tracking-tight text-foreground">Create New Reminder</h3>
          <button 
            onClick={closeModal}
            className="p-2 text-muted-foreground hover:bg-background hover:text-foreground rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
            
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Reminder Title *</label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="e.g., Credit Card Bill, Gas Booking" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                required 
              />
            </div>

            {/* Module & Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Module *</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                  value={module} 
                  onChange={e => setModule(e.target.value)} 
                  required
                >
                  <option value="business">Business</option>
                  <option value="family">Family</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Category *</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                  value={category} 
                  onChange={e => setCategory(e.target.value)} 
                  required
                >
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Amount (₹) *</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-mono" 
                  placeholder="0" 
                  min="0" 
                  value={amount} 
                  onChange={e => setAmount(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Due Date *</label>
                <input 
                  type="date" 
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                  value={dueDate} 
                  onChange={e => setDueDate(e.target.value)} 
                  required 
                />
              </div>
            </div>

            {/* Recurrence Option */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recurrence Cycle</label>
              <select 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                value={recurrence} 
                onChange={e => setRecurrence(e.target.value)}
              >
                <option value="none">One-time</option>
                <option value="monthly">Monthly (Recurring)</option>
                <option value="yearly">Yearly (Recurring)</option>
              </select>
            </div>

            {/* Reminder Schedule Config */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Reminder Schedule (Days in Advance)</label>
              <div className="flex flex-wrap gap-3">
                {['30', '15', '7', '3', '1', '0'].map(val => (
                  <label key={val} className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50" defaultChecked={['7', '3', '1', '0'].includes(val)} />
                    {val === '0' ? 'Due Day' : `${val} Days`}
                  </label>
                ))}
              </div>
            </div>

            {/* Notification Channels Config */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Notification Channels</label>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center gap-2 p-3 rounded-lg border border-border bg-secondary/30 cursor-pointer hover:bg-secondary/50 transition-colors">
                  <input type="checkbox" checked={channels.push} onChange={e => setChannels(c => ({...c, push: e.target.checked}))} className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50" /> 
                  <span className="text-sm font-medium">Push Alert</span>
                </label>
                
                <label className={`flex items-center justify-between p-3 rounded-lg border border-border ${plan === "free" ? 'bg-background opacity-60 cursor-not-allowed' : 'bg-secondary/30 cursor-pointer hover:bg-secondary/50 transition-colors'}`}>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled={plan === "free"} checked={channels.email} onChange={e => setChannels(c => ({...c, email: e.target.checked}))} className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50" />
                    <span className="text-sm font-medium">Email</span>
                  </div>
                  {plan === "free" && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                </label>

                <label className={`flex items-center justify-between p-3 rounded-lg border border-border ${plan === "free" ? 'bg-background opacity-60 cursor-not-allowed' : 'bg-secondary/30 cursor-pointer hover:bg-secondary/50 transition-colors'}`}>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled={plan === "free"} checked={channels.whatsapp} onChange={e => setChannels(c => ({...c, whatsapp: e.target.checked}))} className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50" />
                    <span className="text-sm font-medium">WhatsApp</span>
                  </div>
                  {plan === "free" && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                </label>

                <label className={`flex items-center justify-between p-3 rounded-lg border border-border ${['free', 'personal'].includes(plan) ? 'bg-background opacity-60 cursor-not-allowed' : 'bg-secondary/30 cursor-pointer hover:bg-secondary/50 transition-colors'}`}>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled={['free', 'personal'].includes(plan)} checked={channels.sms} onChange={e => setChannels(c => ({...c, sms: e.target.checked}))} className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50" />
                    <span className="text-sm font-medium">SMS</span>
                  </div>
                  {['free', 'personal'].includes(plan) && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                </label>
              </div>
            </div>
            
          </div>

          <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-secondary/30">
            <button type="button" onClick={closeModal} className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-background border border-border hover:bg-secondary transition-colors text-foreground">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg shadow-sm transition-all hover-lift">
              Save Reminder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
