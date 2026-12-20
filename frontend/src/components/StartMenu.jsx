import React, { useState } from 'react';
import { Menu, User, FileText, Settings, Power, Lock, RotateCcw, Star, GitFork } from 'lucide-react';

export default function StartMenu({
  apps,
  portfolio,
  repos,
  accentColor,
  onOpenApp,
  onLock,
  onRestart,
  onClose,
}) {
  const [powerMenuOpen, setPowerMenuOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState('tiles'); // 'tiles' | 'apps' on <sm

  const sortedApps = [...apps].sort((a, b) => a.title.localeCompare(b.title));
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const topRepo = [...repos].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))[0];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed bottom-10 left-0 right-0 sm:right-auto z-[5100] w-full sm:w-[96vw] max-w-[650px] h-[76dvh] sm:h-[520px] max-h-[calc(100dvh-44px)] flex text-white shadow-2xl border border-white/15 animate-win10-slide-up select-none"
      style={{
        backgroundColor: 'rgba(25, 25, 28, 0.94)',
        backdropFilter: 'blur(28px)',
      }}
    >
      {/* Left Navigation Rail (48px) */}
      <div className="w-12 flex flex-col justify-between py-2 bg-black/20 shrink-0">
        <div>
          <button
            type="button"
            title="Start"
            className="w-12 h-11 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col relative">
          <button
            type="button"
            onClick={() => {
              onOpenApp('about');
              onClose();
            }}
            title={portfolio?.name || 'About Me'}
            className="w-12 h-11 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            {portfolio?.avatar_url ? (
              <img
                src={portfolio.avatar_url}
                alt={portfolio.name}
                className="w-6 h-6 rounded-full object-cover"
              />
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenApp('notepad');
              onClose();
            }}
            title="Documents (Resume)"
            className="w-12 h-11 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenApp('settings');
              onClose();
            }}
            title="Settings"
            className="w-12 h-11 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPowerMenuOpen((v) => !v)}
            title="Power"
            className="w-12 h-11 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <Power className="w-4 h-4" />
          </button>

          {powerMenuOpen && (
            <div className="absolute bottom-11 left-1 w-40 bg-[#252528] border border-white/15 shadow-xl py-1 z-20">
              <button
                type="button"
                onClick={() => {
                  setPowerMenuOpen(false);
                  onClose();
                  onLock();
                }}
                className="w-full px-3 py-2 text-left text-xs flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPowerMenuOpen(false);
                  onClose();
                  onRestart();
                }}
                className="w-full px-3 py-2 text-left text-xs flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Tab Switcher + Middle/Right Panes */}
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row">
        <div className="flex sm:hidden border-b border-white/10 bg-black/25 shrink-0">
          <button
            type="button"
            onClick={() => setMobileTab('tiles')}
            className={`flex-1 py-2 text-xs font-medium ${
              mobileTab === 'tiles' ? 'border-b-2 border-sky-400 text-white' : 'text-gray-400'
            }`}
          >
            Live Tiles
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('apps')}
            className={`flex-1 py-2 text-xs font-medium ${
              mobileTab === 'apps' ? 'border-b-2 border-sky-400 text-white' : 'text-gray-400'
            }`}
          >
            All Apps
          </button>
        </div>

        {/* Middle App List */}
        <div
          className={`${
            mobileTab === 'apps' ? 'flex' : 'hidden'
          } sm:flex w-full sm:w-56 md:w-60 flex-col py-3 px-2 overflow-y-auto border-r border-white/10 shrink-0`}
        >
          <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            All Apps
          </div>
          <div className="flex flex-col gap-0.5">
            {sortedApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  onOpenApp(app.id);
                  onClose();
                }}
                className="flex items-center gap-3 px-2.5 py-2 text-left text-[13px] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center shrink-0">{app.icon}</div>
                <span className="truncate">{app.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Live Tiles Grid */}
        <div
          className={`${
            mobileTab === 'tiles' ? 'block' : 'hidden'
          } sm:block flex-1 p-3 sm:p-4 overflow-y-auto`}
        >
        <div className="text-xs font-semibold text-gray-300 mb-2.5">Portfolio</div>
        <div className="grid grid-cols-3 gap-2">
          {/* Wide Live Tile: GitHub Projects */}
          <button
            type="button"
            onClick={() => {
              onOpenApp('projects');
              onClose();
            }}
            style={{
              background: `linear-gradient(135deg, ${accentColor || '#0078D7'} 0%, #005A9E 100%)`,
            }}
            className="col-span-2 h-24 p-3 flex flex-col justify-between text-left hover:brightness-110 transition-all cursor-pointer border border-white/20 shadow-inner"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">GitHub Projects</span>
              <span className="text-[11px] bg-black/25 px-1.5 py-0.5">
                @{portfolio?.github_username || 'devchandiramanidc'}
              </span>
            </div>
            <div>
              <div className="text-xl font-light leading-tight">
                {repos.length} Repositories
              </div>
              <div className="text-[11px] text-white/90 flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" /> {totalStars} stars
                </span>
                {topRepo && <span className="truncate">Top: {topRepo.name}</span>}
              </div>
            </div>
          </button>

          {/* Medium Tile: About Me (Vivid Teal) */}
          <button
            type="button"
            onClick={() => {
              onOpenApp('about');
              onClose();
            }}
            className="col-span-1 h-24 p-2.5 bg-gradient-to-br from-[#008272] to-[#005B50] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="w-7 h-7 flex items-center justify-center">
              {apps.find((a) => a.id === 'about')?.icon}
            </div>
            <span className="text-xs font-medium">About Me</span>
          </button>

          {/* Medium Tile: Mail / Contact (Royal Indigo/Purple) */}
          <button
            type="button"
            onClick={() => {
              onOpenApp('mail');
              onClose();
            }}
            className="col-span-1 h-24 p-2.5 bg-gradient-to-br from-[#6B69D6] to-[#4B49A8] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="w-7 h-7 flex items-center justify-center">
              {apps.find((a) => a.id === 'mail')?.icon}
            </div>
            <span className="text-xs font-medium">Contact Mail</span>
          </button>

          {/* Wide Tile: Featured Repo (Emerald / Cyan) */}
          <button
            type="button"
            onClick={() => {
              onOpenApp('projects');
              onClose();
            }}
            className="col-span-2 h-24 p-3 bg-gradient-to-br from-[#038387] to-[#005A5E] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="text-[11px] uppercase tracking-wider text-emerald-200 font-semibold">
              Featured Repository
            </div>
            {topRepo ? (
              <div>
                <div className="text-sm font-semibold truncate">{topRepo.name}</div>
                <div className="text-[11px] text-white/85 truncate mt-0.5">
                  {topRepo.description || 'Open GitHub Projects to explore details'}
                </div>
                <div className="flex items-center gap-3 text-[11px] text-white/90 mt-1">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" /> {topRepo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-emerald-200" /> {topRepo.forks_count}
                  </span>
                  {topRepo.language && (
                    <span className="bg-black/25 px-1.5 py-0.2">{topRepo.language}</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-xs text-white/85">Click to browse repositories</div>
            )}
          </button>
        </div>

        <div className="text-xs font-semibold text-gray-300 mt-5 mb-2.5">Tools & System</div>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              onOpenApp('terminal');
              onClose();
            }}
            className="h-20 p-2.5 bg-gradient-to-br from-[#2B579A] to-[#1E3F73] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="w-6 h-6">{apps.find((a) => a.id === 'terminal')?.icon}</div>
            <span className="text-xs font-medium">Terminal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenApp('this-pc');
              onClose();
            }}
            className="h-20 p-2.5 bg-gradient-to-br from-[#CA5010] to-[#9A3B08] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="w-6 h-6">{apps.find((a) => a.id === 'this-pc')?.icon}</div>
            <span className="text-xs font-medium">This PC</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenApp('settings');
              onClose();
            }}
            className="h-20 p-2.5 bg-gradient-to-br from-[#881798] to-[#5C0E68] hover:brightness-110 flex flex-col justify-between text-left cursor-pointer border border-white/20"
          >
            <div className="w-6 h-6">{apps.find((a) => a.id === 'settings')?.icon}</div>
            <span className="text-xs font-medium">Settings</span>
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
