"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";

export function Sidebar() {
  const pathname = usePathname();
  const user = useAppStore((state) => state.user);
  const plan = useAppStore((state) => state.plan);

  const planLabels = {
    free: "Free Plan",
    personal: "Personal Plan",
    family: "Family Plan",
    business: "Business Plan",
  };

  const displayName = user ? user.name : "Dr. Balaji";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);

  return (
    <aside className="sidebar">
      <div className="logo-container">
        <div className="logo-icon">A</div>
        <span className="logo-text">AlertHub</span>
      </div>

      <nav className="nav-menu">
        <li className={`nav-item ${pathname.includes("/dashboard") ? "active" : ""}`}>
          <Link href="/dashboard">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"></path>
            </svg>
            <span>Dashboard</span>
          </Link>
        </li>
        <li className={`nav-item ${pathname.includes("/reminders") ? "active" : ""}`}>
          <Link href="/reminders">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
            </svg>
            <span>All Reminders</span>
          </Link>
        </li>
        <li className={`nav-item ${pathname.includes("/calendar") ? "active" : ""}`}>
          <Link href="/calendar">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <span>Calendar View</span>
          </Link>
        </li>
        <li className={`nav-item ${pathname.includes("/analytics") ? "active" : ""}`}>
          <Link href="/analytics">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            <span>AI Smart Insights</span>
          </Link>
        </li>
        <li className={`nav-item ${pathname.includes("/pricing") ? "active" : ""}`}>
          <Link href="/pricing">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
            </svg>
            <span>Plans &amp; Pricing</span>
          </Link>
        </li>
      </nav>

      <div className="profile-card">
        <div id="sidebar-plan-tag" className="user-plan-badge">{planLabels[plan] || "Free Plan"}</div>
        <div className="user-info" style={{ justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div className="avatar">{initials}</div>
            <div className="user-details">
              <h4>{displayName}</h4>
              <p id="user-tier-label" className="capitalize">{plan} Account</p>
            </div>
          </div>
          <button 
            className="action-btn" 
            title="Log Out" 
            aria-label="Log Out" 
            style={{ marginLeft: "auto" }}
            onClick={() => {
              useAppStore.getState().setIsAuthenticated(false);
              showToast("Logged Out Successfully", `Goodbye, ${displayName}. See you soon!`, "info");
            }}
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px" }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
