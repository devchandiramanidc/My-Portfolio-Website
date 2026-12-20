import React from 'react';
import { Moon, Sun, RefreshCw, Settings, Lock, Image, X } from 'lucide-react';

export default function ActionCenter({
  notifications,
  darkMode,
  accentColor,
  onClearNotifications,
  onToggleDarkMode,
  onCycleWallpaper,
  onRefreshGithub,
  onOpenSettings,
  onLock,
  onClose,
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed top-0 right-0 bottom-10 w-full sm:w-96 z-[5100] flex flex-col justify-between text-white border-l border-white/15 shadow-2xl animate-win10-slide-left select-none"
      style={{
        backgroundColor: 'rgba(26, 26, 29, 0.94)',
        backdropFilter: 'blur(28px)',
      }}
    >
      {/* Notifications */}
      <div className="flex-1 flex flex-col min-h-0 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold tracking-wide text-gray-300">
            Notifications
          </span>
          {notifications.length > 0 && (
            <button
              type="button"
              onClick={onClearNotifications}
              className="text-xs text-sky-400 hover:underline cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {notifications.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-gray-400">
              No new notifications
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className="p-3 bg-white/8 border border-white/10 text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-gray-400 text-[11px]">
                  <span>{n.app}</span>
                  <span>{n.time}</span>
                </div>
                <div className="font-semibold text-white">{n.title}</div>
                <div className="text-gray-300 leading-relaxed">{n.message}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="p-3 border-t border-white/10 bg-black/20">
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={onToggleDarkMode}
            style={darkMode ? { backgroundColor: accentColor || '#0078D7' } : undefined}
            className={`p-2.5 flex flex-col items-start justify-between h-16 text-[11px] border border-white/10 transition-colors cursor-pointer ${
              darkMode ? 'text-white' : 'bg-white/10 hover:bg-white/15'
            }`}
          >
            {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            <span>{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
          </button>

          <button
            type="button"
            onClick={onCycleWallpaper}
            className="p-2.5 flex flex-col items-start justify-between h-16 text-[11px] bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer"
          >
            <Image className="w-4 h-4" />
            <span>Wallpaper</span>
          </button>

          <button
            type="button"
            onClick={onRefreshGithub}
            className="p-2.5 flex flex-col items-start justify-between h-16 text-[11px] bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Sync GitHub</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenSettings();
              onClose();
            }}
            className="p-2.5 flex flex-col items-start justify-between h-16 text-[11px] bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>All settings</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onLock();
            }}
            className="p-2.5 flex flex-col items-start justify-between h-16 text-[11px] bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Lock</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 flex flex-col items-start justify-between h-16 text-[11px] bg-white/10 hover:bg-white/15 border border-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Collapse</span>
          </button>
        </div>
      </div>
    </div>
  );
}
