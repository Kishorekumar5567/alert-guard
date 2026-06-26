"use client";

import React, { useState, useEffect } from "react";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";
import { Loader2 } from "lucide-react";
import { AlertHubLogo } from "@/components/shared/AlertHubLogo";

export function AuthOverlay() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const setIsAuthenticated = useAppStore((state) => state.setIsAuthenticated);
  const [isClient, setIsClient] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;
  
  if (isAuthenticated) {
    return null;
  }

  const handleSkip = () => {
    setIsAuthenticated(true);
    showToast("Logged In", "Successfully bypassed login to Sandbox Mode.", "success");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    showToast("Login Successful", "Welcome back to Alert Guard.", "success");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    showToast("Account Created", "Your Alert Guard account is ready.", "success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Heavy blur backdrop */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-3xl transition-opacity" />

      {/* Floating Modal */}
      <div className="relative w-full max-w-md bg-card/80 border border-border rounded-2xl shadow-2xl p-8 backdrop-blur-xl animate-in zoom-in-95 fade-in duration-300">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center space-y-3 mb-8">
          <AlertHubLogo size={80} />
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Alert Guard</h2>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Manage your Business, Family, and Finance schedules smartly.
          </p>
        </div>

        <div className="flex bg-secondary/50 p-1 rounded-lg mb-6">
          <button
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
              activeTab === "login" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("login")}
          >
            Log In
          </button>
          <button
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
              activeTab === "signup" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Login Form */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin} className="space-y-4 animate-in slide-in-from-left-4 fade-in duration-300">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="e.g., dr.balaji@alerthub.com" 
                defaultValue="dr.balaji@alerthub.com" 
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="••••••••" 
                defaultValue="password123" 
                required 
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg shadow-sm transition-all hover-lift">
              Log In
            </button>
          </form>
        )}

        {/* Signup Form */}
        {activeTab === "signup" && (
          <form onSubmit={handleSignup} className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Full Name</label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="e.g., Dr. Balaji" 
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="e.g., balaji@domain.com" 
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" 
                placeholder="Create a password" 
                required 
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg shadow-sm transition-all hover-lift">
              Create Account
            </button>
          </form>
        )}

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-card px-2 text-muted-foreground uppercase tracking-wider font-semibold">Or connect with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button type="button" className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-border bg-background hover:bg-secondary transition-colors text-sm font-medium">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 12.24 12.24 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.983 0-.74-.08-1.302-.177-1.858H12.24z"/>
            </svg>
            Google
          </button>
          <button type="button" className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-border bg-background hover:bg-secondary transition-colors text-sm font-medium">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </button>
        </div>

        <button
          type="button"
          className="w-full py-2.5 text-sm font-semibold rounded-lg border-2 border-dashed border-border bg-secondary/30 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
          onClick={handleSkip}
        >
          Try Sandbox Mode (Skip Login)
        </button>

      </div>
    </div>
  );
}
