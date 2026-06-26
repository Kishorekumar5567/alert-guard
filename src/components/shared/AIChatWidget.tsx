"use client";

import React, { useState } from "react";

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`ai-chat-widget ${isOpen ? "open" : ""}`} id="ai-chat-widget">
      {/* Chat toggle button */}
      <button
        className="chat-toggle-btn"
        id="chat-toggle-btn"
        aria-label="Toggle AI Chat Assistant"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg className="chat-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
        </svg>
        <span className="chat-badge">AI</span>
      </button>

      {/* Chat Panel Window */}
      <div className={`chat-panel ${isOpen ? "active" : ""}`} id="chat-panel">
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">AI</div>
            <div>
              <h4>AlertHub Advisor</h4>
              <p>Powered by Gemini 1.5 Flash • Online</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.25rem" }}>
            <button className="chat-header-btn" id="chat-voice-toggle" title="Toggle Voice Output" aria-label="Toggle Voice Output" style={{ color: "var(--text-muted)" }}>
              <svg id="voice-on-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "16px", height: "16px" }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
              </svg>
            </button>
            <button className="chat-header-btn" id="chat-close-btn" title="Close Assistant" aria-label="Close Assistant" style={{ fontSize: "1.5rem", lineHeight: 1 }} onClick={() => setIsOpen(false)}>
              &times;
            </button>
          </div>
        </div>

        <div className="chat-messages" id="chat-messages">
          <div className="chat-message bot-message">
            <div className="chat-bubble">Hello! I&apos;m your AlertHub AI Assistant. I can help you analyze cash flow, query upcoming dues, or add a reminder based on your text prompt.</div>
          </div>
        </div>

        {/* Quick Chips */}
        <div className="chat-chips">
          <button className="chat-chip">Dues today?</button>
          <button className="chat-chip">Search EMIs</button>
          <button className="chat-chip">Analyze risks</button>
          <button className="chat-chip">Weekly Outflow</button>
        </div>

        <div className="chat-input-container">
          <input type="text" id="chat-input" placeholder="Ask about EMIs, GST, bills..." />
          <button className="chat-action-btn" id="chat-mic-btn" title="Speak command (Voice)" aria-label="Speak command">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px" }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
            </svg>
          </button>
          <button className="chat-send-btn" id="chat-send-btn" aria-label="Send message">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: "18px", height: "18px", transform: "rotate(90deg)" }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
