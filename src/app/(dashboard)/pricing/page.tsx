"use client";

import React from "react";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";

export default function PricingPage() {
  const currentPlan = useAppStore((state) => state.plan);
  const setPlan = useAppStore((state) => state.setPlan);

  const handleSelectPlan = (plan: string) => {
    setPlan(plan as "free" | "personal" | "family" | "business");
    showToast(`Account Upgraded: ${plan.charAt(0).toUpperCase() + plan.slice(1)}`, `Successfully switched to ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan! All features unlocked.`, "success");
  };

  return (
    <section id="view-pricing" className="app-view active">
      <div className="pricing-header">
        <h2>Choose Your Pricing Plan</h2>
        <p>Unlock premium features, additional notification channels, and shared family/business reminders.</p>
      </div>

      <div className="pricing-grid">
        {/* Free Plan */}
        <div className={`pricing-card ${currentPlan === "free" ? "active" : ""}`} id="pricing-tier-free">
          <h3>Free</h3>
          <p className="description">For basic personal use and small reminders.</p>
          <div className="price">₹0 <span>/ month</span></div>

          <ul className="pricing-features">
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Up to 30 active reminders
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Push notifications
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              WhatsApp &amp; SMS channels
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              Shared family portals
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              Business reminders (GST, TDS)
            </li>
          </ul>

          <button
            className={currentPlan === "free" ? "btn-secondary btn-pricing" : "btn-primary btn-pricing"}
            onClick={() => handleSelectPlan("free")}
          >
            {currentPlan === "free" ? "Current Plan" : "Select"}
          </button>
        </div>

        {/* Personal Plan */}
        <div className={`pricing-card ${currentPlan === "personal" ? "active" : ""}`} id="pricing-tier-personal">
          <h3>Personal</h3>
          <p className="description">Ideal for active individuals tracking personal bills.</p>
          <div className="price">₹99 <span>/ month</span></div>

          <ul className="pricing-features">
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Unlimited reminders
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Push &amp; Email notifications
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              WhatsApp (100 / month)
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              Shared family portals
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              GST &amp; Vendor invoicing
            </li>
          </ul>

          <button
            className={currentPlan === "personal" ? "btn-secondary btn-pricing" : "btn-primary btn-pricing"}
            onClick={() => handleSelectPlan("personal")}
          >
            {currentPlan === "personal" ? "Current Plan" : "Upgrade"}
          </button>
        </div>

        {/* Family Plan */}
        <div className={`pricing-card featured ${currentPlan === "family" ? "active" : ""}`} id="pricing-tier-family">
          <span className="pricing-badge">Popular</span>
          <h3>Family</h3>
          <p className="description">Best for household management and sharing utilities.</p>
          <div className="price">₹199 <span>/ month</span></div>

          <ul className="pricing-features">
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Up to 5 family members
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Shared family reminders
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Unlimited WhatsApp alerts
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              Business reminders
            </li>
            <li style={{ opacity: 0.5, textDecoration: "line-through" }}>
              Multi-entity management
            </li>
          </ul>

          <button
            className={currentPlan === "family" ? "btn-secondary btn-pricing" : "btn-primary btn-pricing"}
            onClick={() => handleSelectPlan("family")}
          >
            {currentPlan === "family" ? "Current Plan" : "Upgrade"}
          </button>
        </div>

        {/* Business Plan */}
        <div className={`pricing-card ${currentPlan === "business" ? "active" : ""}`} id="pricing-tier-business">
          <h3>Business</h3>
          <p className="description">Complete suite for freelancers and SMBs.</p>
          <div className="price">₹499 <span>/ month</span></div>

          <ul className="pricing-features">
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Vendor &amp; GST reminders
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Unlimited SMS &amp; WhatsApp
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Excel/PDF Export Mocks
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Multi-entity support
            </li>
            <li>
              <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Priority AI Advisor
            </li>
          </ul>

          <button
            className={currentPlan === "business" ? "btn-secondary btn-pricing" : "btn-primary btn-pricing"}
            onClick={() => handleSelectPlan("business")}
          >
            {currentPlan === "business" ? "Current Plan" : "Upgrade"}
          </button>
        </div>
      </div>
    </section>
  );
}
