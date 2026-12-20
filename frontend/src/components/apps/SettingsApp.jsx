import React, { useState } from 'react';
import { Palette, Code2, Check, RefreshCw } from 'lucide-react';
import { WALLPAPERS, ACCENT_COLORS } from '../../data/wallpapers';

export default function SettingsApp({
  portfolio,
  darkMode,
  accentColor,
  onSavePortfolio,
  onRefreshGithub,
  onToggleDarkMode,
}) {
  const [section, setSection] = useState('github'); // 'github' | 'personalization'
  const [name, setName] = useState(portfolio?.name || '');
  const [title, setTitle] = useState(portfolio?.title || '');
  const [bio, setBio] = useState(portfolio?.bio || '');
  const [location, setLocation] = useState(portfolio?.location || '');
  const [email, setEmail] = useState(portfolio?.email || '');
  const [githubUsername, setGithubUsername] = useState(portfolio?.github_username || 'octocat');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const sidebarBg = darkMode ? 'bg-[#202020]' : 'bg-[#f3f3f3]';
  const inputBg = darkMode ? 'bg-[#141414] text-white' : 'bg-white text-gray-900';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-500';

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await onSavePortfolio({
        name,
        title,
        bio,
        location,
        email,
        github_username: githubUsername.trim(),
      });
      await onRefreshGithub(githubUsername.trim(), true);
      setSavedMsg('Saved to MongoDB & synced GitHub!');
    } catch {
      setSavedMsg('Updated locally (check backend connection).');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full flex flex-col sm:flex-row text-sm">
      {/* Settings Sidebar (Top tabs on mobile) */}
      <div className={`w-full sm:w-48 border-b sm:border-b-0 sm:border-r ${borderCls} ${sidebarBg} p-2 flex flex-row sm:flex-col gap-1 shrink-0`}>
        <div className="hidden sm:block px-2.5 py-2 text-xs font-semibold">Settings</div>
        <button
          type="button"
          onClick={() => setSection('github')}
          style={section === 'github' ? { backgroundColor: `${accentColor || '#0078D7'}30` } : undefined}
          className="flex-1 sm:flex-none px-2.5 py-2 text-xs flex items-center justify-center sm:justify-start gap-2.5 text-left cursor-pointer hover:bg-white/5"
        >
          <Code2 className="w-4 h-4" />
          <span>Profile & GitHub</span>
        </button>
        <button
          type="button"
          onClick={() => setSection('personalization')}
          style={section === 'personalization' ? { backgroundColor: `${accentColor || '#0078D7'}30` } : undefined}
          className="flex-1 sm:flex-none px-2.5 py-2 text-xs flex items-center justify-center sm:justify-start gap-2.5 text-left cursor-pointer hover:bg-white/5"
        >
          <Palette className="w-4 h-4" />
          <span>Personalization</span>
        </button>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {section === 'github' ? (
          <form onSubmit={handleSaveProfile} className="max-w-lg space-y-4">
            <div>
              <h2 className="text-xl font-light">Your info & GitHub Sync</h2>
              <p className={`text-xs mt-1 ${mutedText}`}>
                Changes are persisted in MongoDB and automatically fetch your live GitHub repositories.
              </p>
            </div>

            {savedMsg && (
              <div className="p-2.5 text-xs bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>{savedMsg}</span>
              </div>
            )}

            <div>
              <label className={`block text-[11px] mb-1 ${mutedText}`}>GitHub Username</label>
              <input
                type="text"
                required
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
                placeholder="e.g. torvalds"
                className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Display Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Role / Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Contact Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-[11px] mb-1 ${mutedText}`}>Bio</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className={`w-full px-3 py-2 text-xs border ${borderCls} ${inputBg} outline-none resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              style={{ backgroundColor: accentColor || '#0078D7' }}
              className="px-5 py-2 text-xs text-white font-medium flex items-center gap-2 hover:brightness-110 disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${saving ? 'animate-spin' : ''}`} />
              <span>{saving ? 'Saving & Syncing...' : 'Save & Sync GitHub'}</span>
            </button>
          </form>
        ) : (
          <div className="max-w-lg space-y-6">
            <div>
              <h2 className="text-xl font-light">Personalization</h2>
              <p className={`text-xs mt-1 ${mutedText}`}>
                Customize your Windows 10 desktop wallpaper, accent color, and app mode.
              </p>
            </div>

            {/* Wallpaper Picker */}
            <div>
              <div className="text-xs font-semibold mb-2.5">Background</div>
              <div className="grid grid-cols-2 gap-3">
                {WALLPAPERS.map((wp) => {
                  const selected = portfolio?.wallpaper === wp.id;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => onSavePortfolio({ wallpaper: wp.id })}
                      style={{
                        ...wp.style,
                        borderColor: selected ? accentColor || '#0078D7' : undefined,
                      }}
                      className={`h-24 p-2.5 border-2 flex items-end text-left text-white text-xs cursor-pointer transition-transform hover:scale-[1.01] ${
                        selected ? 'ring-2 ring-sky-400/50' : 'border-white/15'
                      }`}
                    >
                      <span className="bg-black/45 px-2 py-0.5">{wp.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accent Color */}
            <div>
              <div className="text-xs font-semibold mb-2.5">Windows Accent Color</div>
              <div className="flex flex-wrap gap-2">
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    onClick={() => onSavePortfolio({ accent_color: c.hex })}
                    style={{ backgroundColor: c.hex }}
                    className={`w-9 h-9 flex items-center justify-center cursor-pointer border-2 ${
                      accentColor === c.hex ? 'border-white scale-110' : 'border-transparent'
                    }`}
                  >
                    {accentColor === c.hex && <Check className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Dark / Light Mode */}
            <div>
              <div className="text-xs font-semibold mb-2">Choose your default app mode</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => !darkMode && onToggleDarkMode()}
                  style={darkMode ? { borderColor: accentColor || '#0078D7' } : undefined}
                  className={`px-4 py-2 text-xs border ${borderCls} cursor-pointer ${
                    darkMode ? 'font-semibold bg-white/10' : 'opacity-70'
                  }`}
                >
                  Dark
                </button>
                <button
                  type="button"
                  onClick={() => darkMode && onToggleDarkMode()}
                  style={!darkMode ? { borderColor: accentColor || '#0078D7' } : undefined}
                  className={`px-4 py-2 text-xs border ${borderCls} cursor-pointer ${
                    !darkMode ? 'font-semibold bg-black/10' : 'opacity-70'
                  }`}
                >
                  Light
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
