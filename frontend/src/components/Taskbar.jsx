import React, { useState, useEffect } from 'react';
import {
  Search,
  ChevronUp,
  Wifi,
  Volume2,
  MessageSquare,
  Layers,
} from 'lucide-react';
import { Win10Logo } from './Win10Icons';

export default function Taskbar({
  apps,
  windows,
  activeWindowId,
  startOpen,
  searchOpen,
  actionCenterOpen,
  calendarOpen,
  searchQuery,
  accentColor,
  unreadCount,
  onToggleStart,
  onToggleSearch,
  onSearchChange,
  onToggleTaskView,
  onToggleActionCenter,
  onToggleCalendar,
  onAppClick,
  onShowDesktop,
}) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const dateStr = now.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' });

  // Pinned apps + any open non-pinned apps
  const pinnedIds = ['this-pc', 'projects', 'about', 'terminal', 'mail', 'settings'];
  const taskbarAppIds = [
    ...pinnedIds,
    ...windows.map((w) => w.appId).filter((id) => !pinnedIds.includes(id)),
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-10 z-[5000] flex items-center justify-between select-none text-white border-t border-white/10"
      style={{
        backgroundColor: 'rgba(18, 18, 20, 0.88)',
        backdropFilter: 'blur(24px)',
      }}
    >
      {/* Left: Start, Search, Task View, Pinned/Open Apps */}
      <div className="flex items-center h-full min-w-0 flex-1">
        {/* Start Button */}
        <button
          type="button"
          onClick={onToggleStart}
          title="Start"
          className={`w-11 sm:w-12 h-full flex items-center justify-center transition-colors cursor-pointer shrink-0 group ${
            startOpen ? 'bg-white/15' : 'hover:bg-white/10'
          }`}
        >
          <Win10Logo
            className="w-[18px] h-[18px] transition-colors group-hover:text-[#42a5f5]"
            color={startOpen ? accentColor || '#42a5f5' : 'currentColor'}
          />
        </button>

        {/* Windows 10 Search Box */}
        <div
          onClick={onToggleSearch}
          className={`hidden md:flex items-center h-full w-60 lg:w-72 px-3 gap-2.5 border-r border-white/5 transition-colors cursor-text shrink-0 ${
            searchOpen
              ? 'bg-white text-gray-900'
              : 'bg-[#2b2b2e]/90 hover:bg-[#333337] text-gray-300'
          }`}
        >
          <Search className={`w-4 h-4 shrink-0 ${searchOpen ? 'text-gray-700' : 'text-gray-300'}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              if (!searchOpen) onToggleSearch(true);
              onSearchChange(e.target.value);
            }}
            placeholder="Type here to search"
            className={`w-full bg-transparent text-[13px] outline-none placeholder:text-inherit ${
              searchOpen ? 'text-gray-900' : 'text-white'
            }`}
          />
        </div>

        {/* Mobile/Tablet Search Icon */}
        <button
          type="button"
          onClick={() => onToggleSearch()}
          title="Search"
          className="md:hidden w-10 h-full flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Task View */}
        <button
          type="button"
          onClick={onToggleTaskView}
          title="Task View"
          className="w-10 sm:w-11 h-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <Layers className="w-4 h-4 text-gray-200" />
        </button>

        {/* Pinned & Running Apps */}
        <div className="flex items-center h-full ml-0.5 overflow-x-auto no-scrollbar min-w-0">
          {taskbarAppIds.map((appId) => {
            const app = apps.find((a) => a.id === appId);
            if (!app) return null;
            const win = windows.find((w) => w.appId === appId);
            const isOpen = Boolean(win);
            const isActive = isOpen && activeWindowId === win.id && !win.minimized;

            return (
              <button
                key={appId}
                type="button"
                onClick={() => onAppClick(appId)}
                title={app.title}
                className={`relative w-10 sm:w-12 h-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-white/18'
                    : isOpen
                    ? 'bg-white/7 hover:bg-white/14'
                    : 'hover:bg-white/10'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">{app.icon}</div>

                {/* Windows 10 Taskbar Bottom Indicator */}
                {isOpen && (
                  <span
                    style={{ backgroundColor: accentColor || '#42a5f5' }}
                    className={`absolute bottom-0 h-[2.5px] transition-all duration-150 ${
                      isActive ? 'left-0 right-0' : 'left-2 right-2 opacity-80'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: System Tray */}
      <div className="flex items-center h-full shrink-0 text-xs">
        <button
          type="button"
          title="Show hidden icons"
          className="hidden md:flex w-7 h-full items-center justify-center hover:bg-white/10 cursor-pointer"
        >
          <ChevronUp className="w-3.5 h-3.5 text-gray-300" />
        </button>

        <div
          title="Internet access: Connected"
          className="hidden sm:flex px-2 h-full items-center justify-center hover:bg-white/10 cursor-default"
        >
          <Wifi className="w-4 h-4 text-gray-200" />
        </div>

        <div
          title="Speakers: 100%"
          className="hidden sm:flex px-2 h-full items-center justify-center hover:bg-white/10 cursor-default"
        >
          <Volume2 className="w-4 h-4 text-gray-200" />
        </div>

        {/* Clock & Date */}
        <button
          type="button"
          onClick={onToggleCalendar}
          title={now.toDateString()}
          className={`px-2.5 h-full flex flex-col items-end justify-center leading-tight transition-colors cursor-pointer ${
            calendarOpen ? 'bg-white/15' : 'hover:bg-white/10'
          }`}
        >
          <span className="text-[11px]">{timeStr}</span>
          <span className="text-[11px] text-gray-300">{dateStr}</span>
        </button>

        {/* Action Center */}
        <button
          type="button"
          onClick={onToggleActionCenter}
          title="Action Center"
          className={`relative w-10 h-full flex items-center justify-center transition-colors cursor-pointer ${
            actionCenterOpen ? 'bg-white/15' : 'hover:bg-white/10'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-gray-200" />
          {unreadCount > 0 && (
            <span
              style={{ backgroundColor: accentColor || '#0078D7' }}
              className="absolute bottom-1.5 right-1.5 min-w-[14px] h-[14px] px-0.5 rounded-full text-[9px] font-semibold flex items-center justify-center"
            >
              {unreadCount}
            </span>
          )}
        </button>

        {/* Show Desktop Peek Sliver (far right) */}
        <button
          type="button"
          onClick={onShowDesktop}
          title="Show desktop"
          className="w-1.5 h-full border-l border-white/15 hover:bg-white/25 cursor-pointer"
        />
      </div>
    </div>
  );
}
