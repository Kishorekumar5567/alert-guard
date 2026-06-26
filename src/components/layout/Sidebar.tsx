"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";
import { AlertHubLogo } from "@/components/shared/AlertHubLogo";
import { 
  LayoutDashboard, 
  ListTodo, 
  Calendar, 
  BrainCircuit, 
  CreditCard,
  Search,
  Settings,
  LogOut,
  ChevronDown,
  ChevronsUpDown,
  Zap
} from "lucide-react";

const NAV_ITEMS = [
  { group: "Platform", items: [
    { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { title: "Reminders", href: "/reminders", icon: ListTodo },
    { title: "Planner", href: "/calendar", icon: Calendar },
  ]},
  { group: "Intelligence", items: [
    { title: "Smart Insights", href: "/analytics", icon: BrainCircuit },
  ]},
  { group: "Settings", items: [
    { title: "Plans & Billing", href: "/pricing", icon: CreditCard },
  ]}
];

export function Sidebar() {
  const pathname = usePathname();
  const user = useAppStore((state) => state.user);
  const plan = useAppStore((state) => state.plan);

  const displayName = user ? user.name : "Dr. Balaji";
  const initials = displayName.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);

  return (
    <aside className="h-full flex flex-col bg-card/80 backdrop-blur-xl">
      {/* Workspace Selector */}
      <div className="p-4 border-b border-border">
        <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50 transition-colors">
          <div className="flex items-center gap-3">
            <AlertHubLogo size={28} />
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold tracking-tight">Alert Guard</span>
              <span className="text-xs text-muted-foreground capitalize">{plan} Workspace</span>
            </div>
          </div>
          <ChevronsUpDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        {NAV_ITEMS.map((group) => (
          <div key={group.group}>
            <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider uppercase">
              {group.group}
            </h3>
            <nav className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname.includes(item.href);
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 group relative ${
                      isActive 
                        ? "bg-primary/10 text-primary font-medium" 
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                    )}
                    <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                    <span className="text-sm">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Storage & Upgrade */}
      {plan === 'free' && (
        <div className="px-4 py-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-semibold">Upgrade to Premium</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Unlock AI insights, unlimited channels, and multi-entity support.
            </p>
            <Link href="/pricing" className="block w-full py-2 text-center text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover-lift shadow-sm">
              View Plans
            </Link>
          </div>
        </div>
      )}

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-secondary transition-colors group cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow-inner">
              {initials}
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold">{displayName}</span>
              <span className="text-xs text-muted-foreground">{displayName.toLowerCase().replace(' ', '.')}@acme.com</span>
            </div>
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              useAppStore.getState().setIsAuthenticated(false);
              showToast("Logged Out", "You have been logged out successfully.", "info");
            }}
            className="p-1.5 text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/10"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
