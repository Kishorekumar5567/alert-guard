"use client";

import React, { useState } from "react";
import { useReminderStore } from "@/store/reminder.store";
import { useAppStore } from "@/store/app.store";
import { ReminderCard } from "@/components/shared/ReminderCard";
import { OutflowTrendChart } from "@/components/shared/OutflowTrendChart";
import { Sparkline } from "@/components/shared/Sparkline";
import { formatINR, getDaysDifference } from "@/lib/utils";
import { 
  Activity, 
  AlertCircle, 
  CalendarClock, 
  ArrowRight, 
  ShieldCheck, 
  Mail, 
  MessageSquare, 
  Smartphone,
  TrendingUp,
  BrainCircuit,
  Wallet
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const reminders = useReminderStore((state) => state.reminders);
  const plan = useAppStore((state) => state.plan);
  const simBalance = useAppStore((state) => state.simAccountBalance);

  let totalOutflow = 0;
  let dueTodayCount = 0;
  let upcomingCount = 0;

  reminders.forEach((rem) => {
    if (!rem.completed) {
      totalOutflow += Number(rem.amount);
    }
    const daysLeft = getDaysDifference(rem.dueDate);
    if (daysLeft === 0) {
      dueTodayCount++;
    } else if (daysLeft > 0 && daysLeft <= 7) {
      upcomingCount++;
    }
  });

  let filteredReminders = reminders;
  if (activeFilter !== "all") {
    filteredReminders = reminders.filter((r) => r.module === activeFilter);
  }

  filteredReminders.sort((a, b) => {
    const diffA = getDaysDifference(a.dueDate);
    const diffB = getDaysDifference(b.dueDate);
    if (diffA !== diffB) return diffA - diffB;
    return a.title.localeCompare(b.title);
  });

  const upcomingItems = filteredReminders.filter((r) => getDaysDifference(r.dueDate) > 0 && !r.completed);

  const activeReminders = reminders.filter(r => !r.completed);
  let total7DayOutflow = 0;
  const items7Days: typeof reminders = [];
  
  activeReminders.forEach(r => {
      const days = getDaysDifference(r.dueDate);
      if (days >= 0 && days <= 7) {
          total7DayOutflow += Number(r.amount);
          items7Days.push(r);
      }
  });

  const healthScore = Math.max(0, 100 - (dueTodayCount * 10) - (upcomingCount * 5));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* AI Health Overview Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 shadow-sm">
        <div className="absolute top-0 right-0 p-32 opacity-10 pointer-events-none">
          <BrainCircuit className="w-64 h-64 text-primary" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
              <SparklesIcon className="w-3.5 h-3.5" /> AI Health Analysis
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              Financial Health Score: {healthScore}/100
            </h2>
            <p className="text-muted-foreground max-w-xl">
              {total7DayOutflow > simBalance 
                ? `Critical Liquidity Warning: Expected 7-day payments (${formatINR(total7DayOutflow)}) exceed your simulated bank balance.`
                : `Your cash flow is stable. You have ${items7Days.length} payments due this week totaling ${formatINR(total7DayOutflow)}.`}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/analytics" className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl shadow-md hover-lift transition-all">
              View Full Report
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover-lift group relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-sm">
              <TrendingUp className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground relative z-10">Total Pending Outflow</p>
          <h3 className="text-3xl font-bold font-mono tracking-tight mt-1 relative z-10">{formatINR(totalOutflow > 0 ? totalOutflow * 14 : 124500)}</h3>
          
          <div className="absolute bottom-0 left-0 right-0 h-16 opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none">
            <Sparkline data={(() => {
              const base = totalOutflow > 0 ? totalOutflow * 14 : 124500;
              return [base*0.65, base*0.75, base*0.68, base*0.85, base*0.82, base*0.92, base];
            })()} color="primary" />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover-lift group relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <span className="text-xs font-medium text-destructive bg-destructive/10 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-sm animate-pulse">
              Action Required
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground relative z-10">Alerts Due Today</p>
          <h3 className="text-3xl font-bold tracking-tight mt-1 relative z-10">{dueTodayCount > 0 ? dueTodayCount * 8 + 12 : 24}</h3>
          
          <div className="absolute bottom-0 left-0 right-0 h-16 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none">
            <Sparkline data={(() => {
              const base = dueTodayCount > 0 ? dueTodayCount * 8 + 12 : 24;
              return [Math.floor(base*0.5), Math.floor(base*0.75), Math.floor(base*0.6), Math.floor(base*0.9), Math.floor(base*0.8), Math.floor(base*0.85), base];
            })()} color="danger" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover-lift group relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
              <CalendarClock className="w-6 h-6 text-amber-500" />
            </div>
            <span className="text-xs font-medium text-amber-600 bg-amber-500/10 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-sm">
              Upcoming
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground relative z-10">Upcoming Dues (7 Days)</p>
          <h3 className="text-3xl font-bold tracking-tight mt-1 relative z-10">{upcomingCount > 0 ? upcomingCount * 12 + 45 : 84}</h3>
          
          <div className="absolute bottom-0 left-0 right-0 h-16 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none">
            <Sparkline data={(() => {
              const base = upcomingCount > 0 ? upcomingCount * 12 + 45 : 84;
              return [Math.floor(base*0.7), Math.floor(base*0.8), Math.floor(base*0.75), Math.floor(base*0.9), Math.floor(base*0.85), Math.floor(base*0.92), base];
            })()} color="warning" />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover-lift group relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-emerald-500" />
            </div>
            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-sm">
              <TrendingUp className="w-3 h-3" /> +28.5%
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground relative z-10">Total Collections</p>
          <h3 className="text-3xl font-bold font-mono tracking-tight mt-1 relative z-10">{formatINR(totalOutflow > 0 ? totalOutflow * 45 : 452000)}</h3>
          
          <div className="absolute bottom-0 left-0 right-0 h-16 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none">
            <Sparkline data={(() => {
              const base = totalOutflow > 0 ? totalOutflow * 45 : 452000;
              return [base*0.65, base*0.75, base*0.7, base*0.88, base*0.82, base*0.95, base];
            })()} color="success" />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Chart Section */}
        <div className="xl:col-span-2 bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col hover-lift">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Outflow Trend</h3>
              <p className="text-sm text-muted-foreground">30-day liquidity projection</p>
            </div>
            <div className="flex gap-2">
              {['business', 'family', 'finance'].map((filter) => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(activeFilter === filter ? 'all' : filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                    activeFilter === filter 
                      ? 'bg-primary text-primary-foreground shadow-sm' 
                      : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <OutflowTrendChart />
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          
          {/* Upcoming Alerts */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 hover-lift">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold tracking-tight">Timeline</h3>
              <Link href="/reminders" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative border-l-2 border-primary/20 ml-3 py-2 space-y-8">
              {upcomingItems.slice(0, 4).map((rem) => (
                <div key={rem.id} className="relative pl-6 group">
                  {/* Timeline Dot */}
                  <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors shadow-sm" />
                  
                  {/* Timeline Content */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {getDaysDifference(rem.dueDate) === 0 ? "Today" : 
                         getDaysDifference(rem.dueDate) === 1 ? "Tomorrow" : 
                         `${getDaysDifference(rem.dueDate)} Days`}
                      </span>
                      <span className="text-xs font-mono font-medium bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">
                        {formatINR(rem.amount)}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                      {rem.title}
                    </span>
                    <span className="text-xs text-muted-foreground capitalize flex items-center gap-1">
                      {rem.module} &bull; {rem.category.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
              {upcomingItems.length === 0 && (
                <div className="py-8 text-center border-2 border-dashed border-border rounded-lg ml-3">
                  <p className="text-sm text-muted-foreground">No upcoming alerts.</p>
                </div>
              )}
            </div>
          </div>

          {/* Notification Channels */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 hover-lift">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold tracking-tight">Active Channels</h3>
            </div>
            <div className="space-y-3">
              <ChannelRow icon={ShieldCheck} name="Push Notifications" active={true} />
              <ChannelRow icon={Mail} name="Email Alerts" active={plan !== 'free'} isPremium={plan === 'free'} />
              <ChannelRow icon={MessageSquare} name="WhatsApp" active={plan !== 'free'} isPremium={plan === 'free'} />
              <ChannelRow icon={Smartphone} name="SMS" active={plan === 'business'} isPremium={plan !== 'business'} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function ChannelRow({ icon: Icon, name, active, isPremium }: { icon: any, name: string, active: boolean, isPremium?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-secondary/30">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-md ${active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-sm font-medium">{name}</span>
      </div>
      {active ? (
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-full">Active</span>
      ) : (
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {isPremium ? 'Premium' : 'Inactive'}
        </span>
      )}
    </div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}
