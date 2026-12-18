import React from 'react';

export function Win10Logo({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} className={className} aria-hidden="true">
      <path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.25L21 2.9V11.5H11.5V4.25ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.1L11.5 19.75V12.5Z" />
    </svg>
  );
}

export function ThisPCIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="8" width="32" height="22" rx="2" fill="#1e88e5" stroke="#0d47a1" strokeWidth="1.5" />
      <rect x="6" y="10" width="28" height="16" fill="#64b5f6" />
      <path d="M6 26L18 14L26 21L34 16V26H6Z" fill="#2196f3" opacity="0.65" />
      <rect x="16" y="30" width="8" height="4" fill="#90a4ae" />
      <rect x="11" y="34" width="18" height="2.5" rx="1" fill="#607d8b" />
      <rect x="33" y="15" width="11" height="22" rx="1.5" fill="#37474f" stroke="#263238" strokeWidth="1.2" />
      <rect x="35" y="18" width="7" height="2" rx="0.5" fill="#90a4ae" />
      <circle cx="38.5" cy="32.5" r="1.5" fill="#4fc3f7" />
    </svg>
  );
}

export function FolderIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M4 11C4 9.3 5.3 8 7 8H18L22 12H41C42.7 12 44 13.3 44 15V37C44 38.7 42.7 40 41 40H7C5.3 40 4 38.7 4 37V11Z" fill="#e6a800" />
      <path d="M4 16C4 14.9 4.9 14 6 14H42C43.1 14 44 14.9 44 16V37C44 38.7 42.7 40 41 40H7C5.3 40 4 38.7 4 37V16Z" fill="#ffca28" />
      <rect x="4" y="16" width="40" height="2" fill="#ffe082" opacity="0.6" />
    </svg>
  );
}

export function ProjectsIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M4 11C4 9.3 5.3 8 7 8H18L22 12H41C42.7 12 44 13.3 44 15V37C44 38.7 42.7 40 41 40H7C5.3 40 4 38.7 4 37V11Z" fill="#0063b1" />
      <path d="M4 16C4 14.9 4.9 14 6 14H42C43.1 14 44 14.9 44 16V37C44 38.7 42.7 40 41 40H7C5.3 40 4 38.7 4 37V16Z" fill="#0078d7" />
      <path
        fill="#ffffff"
        d="M24 20.5c-4.1 0-7.5 3.4-7.5 7.5 0 3.3 2.1 6.1 5.1 7.1.4.1.5-.2.5-.4v-1.4c-2.1.5-2.5-1-2.5-1-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.8 2.2.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .6-.2 2.1.8.6-.2 1.3-.3 1.9-.3s1.3.1 1.9.3c1.4-1 2.1-.8 2.1-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.4 3.7.3.2.5.7.5 1.4v2.1c0 .2.1.5.5.4 3-1 5.1-3.8 5.1-7.1 0-4.1-3.4-7.5-7.5-7.5z"
      />
    </svg>
  );
}

export function AboutIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="4" fill="#0078d7" />
      <circle cx="24" cy="18" r="6" fill="#ffffff" />
      <path d="M13 35C13 29.5 17.9 26 24 26C30.1 26 35 29.5 35 35V37H13V35Z" fill="#ffffff" opacity="0.92" />
    </svg>
  );
}

export function TerminalIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="8" width="40" height="32" rx="3" fill="#1e1e1e" stroke="#444" strokeWidth="1.5" />
      <rect x="4" y="8" width="40" height="7" rx="2" fill="#2d2d2d" />
      <path d="M12 22L19 26.5L12 31" stroke="#4fc3f7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="22" y1="31" x2="32" y2="31" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function MailIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="5" y="11" width="38" height="26" rx="2.5" fill="#0078d7" />
      <path d="M5 13L24 26L43 13" stroke="#7fd0ff" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <path d="M5 35L17 23M43 35L31 23" stroke="#2899f5" strokeWidth="2" />
    </svg>
  );
}

export function NotepadIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="9" y="6" width="30" height="36" rx="2" fill="#f5f7fa" stroke="#b0bec5" strokeWidth="1.4" />
      <rect x="9" y="6" width="30" height="7" rx="2" fill="#0288d1" />
      <line x1="14" y1="19" x2="34" y2="19" stroke="#78909c" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="25" x2="34" y2="25" stroke="#78909c" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="31" x2="27" y2="31" stroke="#78909c" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SettingsIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="4" fill="#3b3f47" />
      <path
        fill="#e2e8f0"
        d="M24 17.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm11.2 4.8l-1.9-.6a9.6 9.6 0 0 0-.8-1.9l1-1.7a1 1 0 0 0-.2-1.2l-1.6-1.6a1 1 0 0 0-1.2-.2l-1.7 1a9.6 9.6 0 0 0-1.9-.8l-.6-1.9a1 1 0 0 0-1-.7h-2.2a1 1 0 0 0-1 .7l-.6 1.9a9.6 9.6 0 0 0-1.9.8l-1.7-1a1 1 0 0 0-1.2.2l-1.6 1.6a1 1 0 0 0-.2 1.2l1 1.7a9.6 9.6 0 0 0-.8 1.9l-1.9.6a1 1 0 0 0-.7 1v2.2a1 1 0 0 0 .7 1l1.9.6c.2.7.5 1.3.8 1.9l-1 1.7a1 1 0 0 0 .2 1.2l1.6 1.6a1 1 0 0 0 1.2.2l1.7-1c.6.3 1.2.6 1.9.8l.6 1.9a1 1 0 0 0 1 .7h2.2a1 1 0 0 0 1-.7l.6-1.9c.7-.2 1.3-.5 1.9-.8l1.7 1a1 1 0 0 0 1.2-.2l1.6-1.6a1 1 0 0 0 .2-1.2l-1-1.7c.3-.6.6-1.2.8-1.9l1.9-.6a1 1 0 0 0 .7-1v-2.2a1 1 0 0 0-.7-1zM24 27.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"
      />
    </svg>
  );
}

export function RecycleBinIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M12 14H36L33.5 40C33.3 41.2 32.3 42 31.1 42H16.9C15.7 42 14.7 41.2 14.5 40L12 14Z" fill="#cfd8dc" stroke="#78909c" strokeWidth="1.5" />
      <rect x="10" y="10" width="28" height="4" rx="1.5" fill="#90a4ae" />
      <rect x="19" y="7" width="10" height="3" rx="1" fill="#78909c" />
      <line x1="19" y1="20" x2="19.8" y2="36" stroke="#607d8b" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="24" y1="20" x2="24" y2="36" stroke="#607d8b" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="29" y1="20" x2="28.2" y2="36" stroke="#607d8b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HtmlFileIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M10 6H30L38 14V40C38 41.1 37.1 42 36 42H10C8.9 42 8 41.1 8 40V8C8 6.9 8.9 6 10 6Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.4" />
      <path d="M30 6V14H38L30 6Z" fill="#cbd5e1" />
      <circle cx="23" cy="27" r="9" fill="#0078D7" />
      <path d="M18 27C18 23.5 21 21 24.5 21.5C27 21.8 29 24 29 26.5H21.5C21.5 28.2 22.8 29.5 24.8 29.5C26.2 29.5 27.3 29 28.2 28.2L29.6 30C28.3 31.3 26.4 32 24.3 32C20.7 32 18 29.8 18 27Z" fill="#38bdf8" />
    </svg>
  );
}

export function HeroWindowBeams({ light = false }) {
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor={light ? '#ffffff' : '#63d2ff'} stopOpacity={light ? '0.65' : '0.45'} />
          <stop offset="45%" stopColor={light ? '#bdeaff' : '#008cff'} stopOpacity={light ? '0.35' : '0.24'} />
          <stop offset="100%" stopColor="#003b80" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="paneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={light ? '#e0f7ff' : '#33b5ff'} stopOpacity={light ? '0.55' : '0.42'} />
          <stop offset="100%" stopColor={light ? '#64c8ff' : '#0056b3'} stopOpacity={light ? '0.25' : '0.15'} />
        </linearGradient>
        <filter id="glowBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      {/* Perspective light rays */}
      <polygon points="880,310 1920,40 1920,490 880,520" fill="url(#beamGrad)" filter="url(#glowBlur)" />
      <polygon points="880,545 1920,545 1920,1040 880,760" fill="url(#beamGrad)" filter="url(#glowBlur)" />
      <polygon points="620,380 855,320 855,525 620,525" fill="url(#paneGrad)" />
      <polygon points="885,310 1190,235 1190,525 885,525" fill="url(#paneGrad)" />
      <polygon points="620,550 855,550 855,755 620,695" fill="url(#paneGrad)" />
      <polygon points="885,550 1190,550 1190,840 885,765" fill="url(#paneGrad)" />
    </svg>
  );
}
