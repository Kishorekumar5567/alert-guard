"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";

export function AuthOverlay() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const setIsAuthenticated = useAppStore((state) => state.setIsAuthenticated);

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
    showToast("Login Successful", "Welcome back to AlertHub.", "success");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    showToast("Account Created", "Your AlertHub account is ready.", "success");
  };

  return (
    <div className="auth-container active" id="auth-container">
      <div className="auth-card">
        <div className="auth-logo-header">
          <div className="auth-logo-icon">A</div>
          <h2>AlertHub</h2>
        </div>
        <p className="auth-tagline">Manage your Business, Family, and Finance schedules smartly.</p>

        <div className="auth-tabs">
          <button
            className={`auth-tab-btn ${activeTab === "login" ? "active" : ""}`}
            id="tab-login"
            onClick={() => setActiveTab("login")}
          >
            Log In
          </button>
          <button
            className={`auth-tab-btn ${activeTab === "signup" ? "active" : ""}`}
            id="tab-signup"
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Login Form */}
        <form
          id="login-form"
          className={`auth-form ${activeTab === "login" ? "active" : ""}`}
          onSubmit={handleLogin}
        >
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input type="email" id="login-email" className="form-control" placeholder="e.g., dr.balaji@alerthub.com" defaultValue="dr.balaji@alerthub.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input type="password" id="login-password" className="form-control" placeholder="••••••••" defaultValue="password123" required />
          </div>
          <button type="submit" className="btn-primary auth-submit-btn">Log In</button>
        </form>

        {/* Signup Form */}
        <form
          id="signup-form"
          className={`auth-form ${activeTab === "signup" ? "active" : ""}`}
          onSubmit={handleSignup}
        >
          <div className="form-group">
            <label htmlFor="signup-name">Full Name</label>
            <input type="text" id="signup-name" className="form-control" placeholder="e.g., Dr. Balaji" required />
          </div>
          <div className="form-group">
            <label htmlFor="signup-country">Country</label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <select id="signup-country" className="form-control" style={{ flex: 1 }} required defaultValue="">
                <option value="" disabled>Select a country</option>
                <option value="IN">India</option>
                <option value="US">United States</option>
              </select>
              <span id="signup-country-symbol" className="form-control" style={{ width: "3.5rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)" }}>--</span>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="signup-email">Email Address</label>
            <input type="email" id="signup-email" className="form-control" placeholder="e.g., balaji@domain.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input type="password" id="signup-password" className="form-control" placeholder="Create a password" required />
          </div>
          <button type="submit" className="btn-primary auth-submit-btn">Create Account</button>
        </form>

        <div className="auth-divider">
          <span>or connect with</span>
        </div>

        <div className="social-login-grid">
          <button className="social-btn btn-google" id="social-btn-google" type="button">
            <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 12.24 12.24 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.983 0-.74-.08-1.302-.177-1.858H12.24z"/></svg>
            Google
          </button>
          <button className="social-btn btn-github" id="social-btn-github" type="button">
            <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            GitHub
          </button>
        </div>

        <div className="auth-footer">
          <button
            type="button"
            className="btn-secondary"
            id="auth-skip-btn"
            style={{ width: "100%", fontSize: "0.85rem", padding: "0.4rem", borderStyle: "dashed", justifyContent: "center" }}
            onClick={handleSkip}
          >
            Try Sandbox Mode (Skip Login)
          </button>
        </div>
      </div>
    </div>
  );
}
