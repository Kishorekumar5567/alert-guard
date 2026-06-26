"use client";

import React, { useState } from "react";
import { MessageSquare, X, Mic, Send, Bot, Sparkles } from "lucide-react";

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Chat toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-all duration-300 hover-lift ${
          isOpen ? "bg-secondary text-foreground scale-90" : "bg-primary text-primary-foreground"
        }`}
        aria-label="Toggle AI Chat Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-background"></span>
          </span>
        )}
      </button>

      {/* Chat Panel Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300 flex flex-col h-[500px] max-h-[80vh]">
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-sm">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight text-foreground">Alert Guard Advisor</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-500">Online</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-muted/30">
            {/* Initial message */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm p-3 shadow-sm text-sm text-foreground/90 leading-relaxed">
                Hello! I'm your Alert Guard AI Assistant. I can help you analyze cash flow, query upcoming dues, or add a reminder based on your text prompt.
              </div>
            </div>
          </div>

          {/* Quick Chips */}
          <div className="px-4 py-3 flex gap-2 overflow-x-auto custom-scrollbar border-t border-border bg-secondary/30">
            <button className="whitespace-nowrap px-3 py-1.5 bg-background border border-border rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">Dues today?</button>
            <button className="whitespace-nowrap px-3 py-1.5 bg-background border border-border rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">Search EMIs</button>
            <button className="whitespace-nowrap px-3 py-1.5 bg-background border border-border rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">Analyze risks</button>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-card border-t border-border">
            <div className="flex items-center gap-2 bg-secondary/50 border border-border rounded-xl p-1 shadow-inner">
              <input 
                type="text" 
                className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none text-foreground placeholder:text-muted-foreground" 
                placeholder="Ask about EMIs, GST..." 
              />
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg">
                <Mic className="w-4 h-4" />
              </button>
              <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-sm">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}
