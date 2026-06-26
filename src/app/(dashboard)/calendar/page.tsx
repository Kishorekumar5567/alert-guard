"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { formatINR } from "@/lib/utils";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Info, 
  Plus, 
  CalendarCheck 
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
      <div key={`prev-${i}`} className="min-h-[100px] p-2 border-b border-r border-border bg-secondary/20 opacity-50">
        <span className="text-sm text-muted-foreground">{prevMonthTotalDays - i + 1}</span>
      </div>
    );
  }

  // Days of current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dayDate = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    const dayReminders = reminders.filter((r) => r.dueDate === dateStr && !r.completed);
    const isSelected = selectedDate.toDateString() === dayDate.toDateString();
    
    // Check if it's actually today
    const isToday = new Date().toDateString() === dayDate.toDateString();

    gridCells.push(
      <div
        key={`day-${d}`}
        onClick={() => setSelectedDate(dayDate)}
        className={`min-h-[100px] p-2 border-b border-r border-border cursor-pointer transition-all hover:bg-secondary/50 relative ${
          isSelected ? "bg-primary/5 ring-1 ring-inset ring-primary" : ""
        }`}
      >
        <div className="flex justify-between items-start mb-1">
          <span className={`flex items-center justify-center w-7 h-7 text-sm rounded-full ${
            isToday ? "bg-primary text-primary-foreground font-bold shadow-sm" : isSelected ? "font-bold text-primary" : "text-foreground font-medium"
          }`}>
            {d}
          </span>
        </div>
        
        {/* Events */}
        <div className="space-y-1 mt-1 overflow-hidden">
          {dayReminders.slice(0, 3).map((r) => {
            let dotColor = "bg-emerald-500";
            if (r.module === "finance") dotColor = "bg-amber-500";
            else if (r.module === "business") dotColor = "bg-primary";
            
            return (
              <div key={r.id} className="flex items-center gap-1.5 px-1.5 py-1 rounded bg-secondary/80 text-[10px] font-medium truncate w-full">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`}></span>
                <span className="truncate">{r.title}</span>
              </div>
            );
          })}
          {dayReminders.length > 3 && (
            <div className="text-[10px] font-medium text-muted-foreground px-1.5">
              +{dayReminders.length - 3} more
            </div>
          )}
        </div>
      </div>
    );
  }

  const totalCells = firstDayIndex + daysInMonth;
  const remainingCells = 42 - totalCells;

  // Fill next month days
  for (let i = 1; i <= remainingCells; i++) {
    gridCells.push(
      <div key={`next-${i}`} className="min-h-[100px] p-2 border-b border-r border-border bg-secondary/20 opacity-50">
        <span className="text-sm text-muted-foreground">{i}</span>
      </div>
    );
  }

  const selectedDateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
  const selectedReminders = reminders.filter((r) => r.dueDate === selectedDateStr && !r.completed);

  return (
    <div className="h-full flex flex-col xl:flex-row gap-8 animate-in fade-in duration-500">
      
      {/* Calendar Grid Section */}
      <div className="flex-1 flex flex-col bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <CalendarIcon className="w-6 h-6 text-primary" />
            {monthNames[month]} {year}
          </h2>
          <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-lg border border-border">
            <button onClick={prevMonth} className="p-2 hover:bg-background rounded-md transition-colors text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={goToToday} className="px-4 py-1.5 text-sm font-semibold hover:bg-background rounded-md transition-colors text-foreground">
              Today
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-background rounded-md transition-colors text-muted-foreground hover:text-foreground">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-border bg-secondary/30">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground border-r border-border last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 border-l border-t-0 border-border">
          {gridCells}
        </div>
      </div>

      {/* Side Panel */}
      <div className="w-full xl:w-96 flex-shrink-0 space-y-6">
        
        <div className="bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col min-h-[400px] hover-lift">
          <div className="mb-6 pb-4 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Schedule for</h3>
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {selectedDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" })}
            </h2>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto">
            {selectedReminders.length > 0 ? (
              selectedReminders.map((rem) => {
                const catLabel = CATEGORY_LABEL_MAP[rem.category] || rem.category;
                return (
                  <div key={rem.id} className="p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{rem.title}</h4>
                      <span className="text-sm font-bold font-mono text-foreground">{formatINR(rem.amount)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-background px-2 py-0.5 rounded border border-border text-muted-foreground">
                        {rem.module}
                      </span>
                      <span className="text-[11px] text-muted-foreground font-medium">{catLabel}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-muted-foreground opacity-60">
                <CalendarCheck className="w-12 h-12 mb-3 opacity-50" />
                <p className="text-sm font-medium">No schedule for this day</p>
              </div>
            )}
          </div>

          <button 
            onClick={() => useReminderStore.getState().openModal()}
            className="w-full mt-6 py-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/20 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Event for {selectedDate.getDate()} {monthNames[selectedDate.getMonth()].slice(0,3)}
          </button>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-5 flex gap-3 hover-lift">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold tracking-tight mb-1 text-foreground">Smart Dispatch</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Alerts are dispatched in advance according to your reminder schedule configurations (e.g. 30, 15, 7, 3, 1 days prior, and due day) to ensure you never miss a payment.
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
}
