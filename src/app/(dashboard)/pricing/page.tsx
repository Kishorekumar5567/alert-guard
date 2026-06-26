"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/app.store";
import { showToast } from "@/lib/toast";
import { Check, X, Sparkles, Building2, MessageCircle } from "lucide-react";

export default function PricingPage() {
  const currentPlan = useAppStore((state) => state.plan);
  const setPlan = useAppStore((state) => state.setPlan);
  const [isYearly, setIsYearly] = useState(true);

  const handleSelectPlan = (plan: string) => {
    setPlan(plan as "free" | "personal" | "family" | "business");
    showToast(`Plan Updated`, `Successfully switched to ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan.`, "success");
  };

  return (
    <div className="space-y-16 pb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Banner */}
      <div className="text-center max-w-3xl mx-auto pt-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground">
          Simple, transparent pricing.
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Unlock premium features, AI-driven cash flow analysis, and unlimited channels to manage your financial life like a pro.
        </p>

        {/* Monthly/Yearly Toggle */}
        <div className="flex items-center justify-center gap-3">
          <span className={`text-sm font-semibold ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-7 rounded-full bg-secondary border border-border relative transition-colors focus:outline-none"
          >
            <div className={`absolute top-1 w-5 h-5 rounded-full bg-primary transition-transform shadow-sm ${isYearly ? "left-8" : "left-1"}`}></div>
          </button>
          <span className={`text-sm font-semibold ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
            Annually <span className="ml-1 text-[10px] uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        
        <PricingCard 
          title="Free"
          description="For basic personal tracking."
          price={0}
          currentPlan={currentPlan}
          planId="free"
          onSelect={handleSelectPlan}
          features={[
            { name: "Up to 30 active reminders", included: true },
            { name: "Push notifications", included: true },
            { name: "WhatsApp & SMS channels", included: false },
            { name: "Shared family portals", included: false },
            { name: "Business & Tax alerts", included: false },
          ]}
        />

        <PricingCard 
          title="Personal"
          description="Ideal for active individuals."
          price={isYearly ? 79 : 99}
          currentPlan={currentPlan}
          planId="personal"
          onSelect={handleSelectPlan}
          features={[
            { name: "Unlimited reminders", included: true },
            { name: "Push & Email notifications", included: true },
            { name: "WhatsApp (100 / month)", included: true },
            { name: "Shared family portals", included: false },
            { name: "Business & Tax alerts", included: false },
          ]}
        />

        <PricingCard 
          title="Family"
          description="Best for household management."
          price={isYearly ? 159 : 199}
          currentPlan={currentPlan}
          planId="family"
          onSelect={handleSelectPlan}
          isPopular
          features={[
            { name: "Up to 5 family members", included: true },
            { name: "Shared family reminders", included: true },
            { name: "Unlimited WhatsApp alerts", included: true },
            { name: "Business & Tax alerts", included: false },
            { name: "Multi-entity management", included: false },
          ]}
        />

        <PricingCard 
          title="Business"
          description="Complete suite for freelancers."
          price={isYearly ? 399 : 499}
          currentPlan={currentPlan}
          planId="business"
          onSelect={handleSelectPlan}
          features={[
            { name: "Vendor & GST reminders", included: true },
            { name: "Unlimited SMS & WhatsApp", included: true },
            { name: "Excel/PDF Exporting", included: true },
            { name: "Multi-entity support", included: true },
            { name: "Priority AI Advisor", included: true },
          ]}
        />
      </div>

      {/* Enterprise Contact Card */}
      <div className="max-w-5xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 hover-lift">
        <div>
          <h3 className="text-2xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" /> Enterprise Solutions
          </h3>
          <p className="text-muted-foreground max-w-xl">
            Need custom SLA, dedicated support, and advanced integrations with your ERP or banking systems? Let's build a tailored solution.
          </p>
        </div>
        <button className="whitespace-nowrap px-6 py-3 bg-secondary text-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-colors shadow-sm">
          Contact Sales
        </button>
      </div>

    </div>
  );
}

function PricingCard({ 
  title, description, price, features, isPopular, currentPlan, planId, onSelect 
}: { 
  title: string, description: string, price: number, features: any[], isPopular?: boolean, currentPlan: string, planId: string, onSelect: (id: string) => void 
}) {
  const isCurrent = currentPlan === planId;

  return (
    <div className={`relative flex flex-col bg-card rounded-2xl p-6 transition-all duration-300 hover-lift
      ${isPopular ? 'border-2 border-primary shadow-lg scale-105 z-10' : 'border border-border shadow-sm'}
    `}>
      {isPopular && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3" /> Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground h-10">{description}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-extrabold tracking-tight text-foreground">₹{price}</span>
        {price > 0 && <span className="text-muted-foreground ml-1">/ mo</span>}
      </div>

      <button 
        onClick={() => onSelect(planId)}
        className={`w-full py-2.5 rounded-xl font-semibold mb-8 transition-colors shadow-sm
          ${isCurrent 
            ? 'bg-secondary text-muted-foreground cursor-default hover-lift' 
            : isPopular 
              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
              : 'bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
          }
        `}
      >
        {isCurrent ? 'Current Plan' : 'Select Plan'}
      </button>

      <ul className="space-y-3 mt-auto">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm">
            {feature.included ? (
              <Check className="w-5 h-5 text-emerald-500 shrink-0" />
            ) : (
              <X className="w-5 h-5 text-muted-foreground/30 shrink-0" />
            )}
            <span className={feature.included ? "text-foreground font-medium" : "text-muted-foreground/50 line-through"}>
              {feature.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
