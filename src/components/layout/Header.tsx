"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useReminderStore } from "@/store/reminder.store";

export function Header() {
  const pathname = usePathname();
  const setSearchQuery = useReminderStore((state) => state.setSearchQuery);

  const getPageTitles = () => {
    if (pathname.includes("/dashboard")) {
      return {
        title: "Dashboard",
        subtitle: "Welcome back, Dr. Balaji. Here is your overview.",
      };
    }
    if (pathname.includes("/reminders")) {
      return {
        title: "All Reminders",
        subtitle: "Create, edit, search, and track schedules.",
      };
    }
    if (pathname.includes("/calendar")) {
      return {
        title: "Calendar View",
        subtitle: "Visual monthly calendar mapping all payment deadlines.",
      };
    }
    if (pathname.includes("/analytics")) {
      return {
        title: "AI Smart Insights",
        subtitle: "Liquidity forecasts, due-date overlaps, and cash flow analysis.",
      };
    }
    if (pathname.includes("/pricing")) {
      return {
        title: "Plans & Pricing",
        subtitle: "Upgrade your alert levels, unlock premium channels, and sync with family.",
      };
    }
    return { title: "AlertHub", subtitle: "" };
  };

  const { title, subtitle } = getPageTitles();

  return (
    <header className="top-header">
      <button className="menu-toggle" id="sidebar-toggle" aria-label="Toggle Navigation Sidebar">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>

      <div className="page-title">
        <h1 id="view-title">{title}</h1>
        <p id="view-subtitle">{subtitle}</p>
      </div>

      <div className="header-actions">
        <select
          id="header-country-select"
          className="select-custom"
          style={{ padding: "0.5rem", fontSize: "0.85rem", maxWidth: "150px", fontWeight: 500 }}
          aria-label="Select Country"
          defaultValue="India"
        >
          <option value="India">India (₹)</option>
          <option value="United States">United States ($)</option>
          <option value="United Kingdom">United Kingdom (£)</option>
          <option value="Europe">Europe (€)</option>
        </select>

        <div className="search-bar">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input
            type="text"
            id="global-search"
            placeholder="Search reminders..."
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <ThemeToggle />

        <button className="btn-primary" id="add-reminder-btn" onClick={() => useReminderStore.getState().openModal()}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px" }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Add Reminder
        </button>
      </div>
    </header>
  );
}
