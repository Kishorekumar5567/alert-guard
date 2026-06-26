"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { Reminder } from "@/types";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { showToast } from "@/lib/toast";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Play, 
  Edit3, 
  Trash2, 
  BellRing,
  Inbox,
  Plus
} from "lucide-react";

const CATEGORY_LABEL_MAP: Record<string, string> = {
  gst: "GST", vendor_payment: "Vendor Payments", customer_invoice: "Customer Invoice",
  employee_salary: "Employee Salary", office_rent: "Office Rent", professional_tax: "Professional Tax",
  tds: "TDS", license_renewal: "License Renewal", amc_renewal: "AMC Renewal",
  electricity: "Electricity Bill", water: "Water Bill", gas: "Gas Booking",
  mobile: "Mobile Recharge", broadband: "Broadband", ott: "OTT Subscription",
  school_fees: "School Fees", property_tax: "Property Tax", passport: "Passport Renewal",
  vehicle_service: "Vehicle Service", credit_card: "Credit Card", emi: "EMI",
  home_loan: "Home Loan", personal_loan: "Personal Loan", lic: "LIC Premium",
  health_insurance: "Health Insurance", car_insurance: "Car Insurance", sip: "SIP",
  fixed_deposit: "Fixed Deposit", income_tax: "Income Tax",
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
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
              className="pl-9 pr-8 py-2 rounded-lg border border-border bg-background text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none appearance-none cursor-pointer hover:bg-secondary/50 transition-colors"
            >
              <option value="all">All Modules</option>
              <option value="business">Business</option>
              <option value="family">Family</option>
              <option value="finance">Finance</option>
            </select>
          </div>
          <div className="relative">
            <select
              value={filterSchedule}
              onChange={(e) => setFilterSchedule(e.target.value)}
              className="px-4 pr-8 py-2 rounded-lg border border-border bg-background text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none appearance-none cursor-pointer hover:bg-secondary/50 transition-colors"
            >
              <option value="all">All Schedules</option>
              <option value="today">Due Today</option>
              <option value="soon">Due in 7 Days</option>
              <option value="month">Due this Month</option>
            </select>
          </div>
        </div>
        
        <button 
          onClick={() => useReminderStore.getState().openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover-lift shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Reminder</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary/50 border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Reminder Name</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <Inbox className="w-12 h-12 mb-3 opacity-20" />
                      <p className="text-sm font-medium">No reminders found.</p>
                      <p className="text-xs mt-1">Try adjusting your filters or search.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                list.map((rem: Reminder) => {
                  const daysLeft = getDaysDifference(rem.dueDate);
                  let statusColor = "bg-emerald-500";
                  let statusBg = "bg-emerald-500/10";
                  let statusTextColor = "text-emerald-600 dark:text-emerald-400";
                  let statusText = "Upcoming";
                  
                  if (daysLeft < 0) {
                    statusColor = "bg-destructive";
                    statusBg = "bg-destructive/10";
                    statusTextColor = "text-destructive";
                    statusText = "Overdue";
                  } else if (daysLeft === 0) {
                    statusColor = "bg-destructive";
                    statusBg = "bg-destructive/10";
                    statusTextColor = "text-destructive";
                    statusText = "Due Today";
                  } else if (daysLeft === 1) {
                    statusColor = "bg-amber-500";
                    statusBg = "bg-amber-500/10";
                    statusTextColor = "text-amber-600 dark:text-amber-500";
                    statusText = "Due Tomorrow";
                  }

                  const catLabel = CATEGORY_LABEL_MAP[rem.category] || rem.category;
                  const formattedDate = new Date(rem.dueDate).toLocaleDateString("en-IN", {
                    day: "numeric", month: "short", year: "numeric",
                  });

                  return (
                    <tr key={rem.id} className="group hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusBg} ${statusTextColor}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusColor}`}></span>
                          {statusText}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center border border-border">
                            <BellRing className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{rem.title}</p>
                            <div className="flex gap-1 mt-1">
                              {rem.channels.map(c => (
                                <span key={c} className="text-[10px] uppercase tracking-wider font-bold bg-secondary text-muted-foreground px-1.5 py-0.5 rounded border border-border/50">
                                  {c}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-foreground uppercase tracking-wider">{rem.module}</span>
                          <span className="text-xs text-muted-foreground">{catLabel}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-foreground">{formattedDate}</div>
                        <div className="text-xs text-muted-foreground">
                          {daysLeft === 0 ? "Today" : daysLeft > 0 ? `In ${daysLeft} days` : `${Math.abs(daysLeft)} days ago`}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <span className="text-sm font-bold font-mono text-foreground">{formatINR(rem.amount)}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => {
                              showToast(`${rem.title}`, `Mock notification sent: ${formatINR(rem.amount)} due on ${formattedDate}.`, daysLeft <= 0 ? "danger" : "info");
                            }}
                            className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
                            title="Simulate Alert"
                          >
                            <Play className="w-4 h-4" />
                          </button>
                          <button 
                            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete "${rem.title}"?`)) {
                                deleteReminder(rem.id);
                              }
                            }}
                            className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {/* More options for mobile / when not hovering */}
                        <button className="p-1.5 text-muted-foreground md:hidden group-hover:hidden">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
