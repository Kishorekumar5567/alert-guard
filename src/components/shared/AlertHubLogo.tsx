import React from 'react';

export const AlertHubLogo = ({ className = '', size = 100 }: { className?: string, size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ transition: 'transform 0.3s ease, filter 0.3s ease' }}
  >
    <defs>
      <linearGradient id="grad-top" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00E676" />
        <stop offset="100%" stopColor="#00B0FF" />
      </linearGradient>
      <linearGradient id="grad-bl" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2979FF" />
        <stop offset="100%" stopColor="#651FFF" />
      </linearGradient>
      <linearGradient id="grad-br" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF1744" />
        <stop offset="100%" stopColor="#FF9100" />
      </linearGradient>
      <linearGradient id="grad-bell" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2979FF" />
        <stop offset="100%" stopColor="#651FFF" />
      </linearGradient>
    </defs>

    {/* Connecting Arcs */}
    {/* Top to Bottom-Left (Cyan to Blue) */}
    <path d="M 35 30 A 30 30 0 0 0 20 65" stroke="#00B0FF" strokeWidth="8" fill="none" strokeLinecap="round" />
    {/* Bottom-Left to Bottom-Right (Blue to Purple) */}
    <path d="M 30 82 A 30 30 0 0 0 70 82" stroke="#651FFF" strokeWidth="8" fill="none" strokeLinecap="round" />
    {/* Bottom-Right to Top (Orange to Cyan) */}
    <path d="M 80 65 A 30 30 0 0 0 65 30" stroke="#FF9100" strokeWidth="8" fill="none" strokeLinecap="round" />

    {/* Center Bell */}
    <g className="logo-bell" style={{ transformOrigin: '50px 55px' }}>
      <path d="M50 35 C44 35 41 40 41 45 L38 58 C37 62 40 65 44 65 L56 65 C60 65 63 62 62 58 L59 45 C59 40 56 35 50 35 Z" fill="url(#grad-bell)" />
      <path d="M47 66 C47 68 48 70 50 70 C52 70 53 68 53 66 Z" fill="url(#grad-bell)" />
      {/* Sound waves */}
      <path d="M33 46 Q28 50 33 58" stroke="url(#grad-bell)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M67 46 Q72 50 67 58" stroke="url(#grad-bell)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>

    {/* Top Node: Family */}
    <circle cx="50" cy="20" r="16" fill="url(#grad-top)" />
    {/* Adult 1 */}
    <circle cx="45" cy="14" r="3.5" fill="white" />
    <path d="M41 24 C41 20 49 20 49 24" fill="white" />
    {/* Adult 2 */}
    <circle cx="55" cy="14" r="3.5" fill="white" />
    <path d="M51 24 C51 20 59 20 59 24" fill="white" />
    {/* Child */}
    <circle cx="50" cy="22" r="2.5" fill="white" />
    <path d="M47 28 C47 25 53 25 53 28" fill="white" />

    {/* Bottom-Left Node: Work/Briefcase */}
    <circle cx="20" cy="72" r="16" fill="url(#grad-bl)" />
    <rect x="13" y="68" width="14" height="9" rx="1" fill="white" />
    <path d="M16 68 V66 C16 64 24 64 24 66 V68" stroke="white" strokeWidth="1.5" fill="none" />
    <rect x="18" y="71" width="4" height="3" rx="0.5" fill="url(#grad-bl)" />

    {/* Bottom-Right Node: Chart */}
    <circle cx="80" cy="72" r="16" fill="url(#grad-br)" />
    <rect x="73" y="73" width="3.5" height="5" rx="0.5" fill="white" />
    <rect x="78" y="69" width="3.5" height="9" rx="0.5" fill="white" />
    <rect x="83" y="65" width="3.5" height="13" rx="0.5" fill="white" />
  </svg>
);
