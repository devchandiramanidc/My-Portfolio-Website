import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ThisPCIcon,
  ProjectsIcon,
  AboutIcon,
  TerminalIcon,
  MailIcon,
  NotepadIcon,
  SettingsIcon,
  RecycleBinIcon,
  HtmlFileIcon,
  HeroWindowBeams,
} from './components/Win10Icons';
import { WALLPAPERS } from './data/wallpapers';
import {
  DEFAULT_PORTFOLIO,
  fetchPortfolio,
  updatePortfolio,
  fetchGithubData,
} from './services/api';
import LockScreen from './components/LockScreen';
import WindowFrame from './components/WindowFrame';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import ActionCenter from './components/ActionCenter';
import ProjectsApp from './components/apps/ProjectsApp';
import AboutApp from './components/apps/AboutApp';
import ThisPCApp from './components/apps/ThisPCApp';
import TerminalApp from './components/apps/TerminalApp';
import MailApp from './components/apps/MailApp';
import NotepadApp from './components/apps/NotepadApp';
import SettingsApp from './components/apps/SettingsApp';
import RecycleBinApp from './components/apps/RecycleBinApp';
import ProjectPreviewApp from './components/apps/ProjectPreviewApp';
import { RefreshCw, Image, Settings, Terminal, FolderGit2, X } from 'lucide-react';

const isMobileViewport = () => typeof window !== 'undefined' && window.innerWidth < 768;

const INITIAL_WINDOWS = [
  {
    id: 'win-projects',
    appId: 'projects',
    title: 'GitHub Projects',
    x: 110,
    y: 44,
    width: 860,
    height: 540,
    minimized: false,
    maximized: isMobileViewport(),
    zIndex: 10,
  },
];

export default function App() {
  const [locked, setLocked] = useState(true);
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
  const [repos, setRepos] = useState([]);
  const [githubUser, setGithubUser] = useState(null);
  const [ghLoading, setGhLoading] = useState(false);
  const [ghError, setGhError] = useState('');

  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState('win-projects');
  const [topZ, setTopZ] = useState(11);
  const [selectedIcon, setSelectedIcon] = useState(null);

  const [startOpen, setStartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [taskViewOpen, setTaskViewOpen] = useState(false);
  const [actionCenterOpen, setActionCenterOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      app: 'Portfolio OS',
      title: 'Welcome to Windows 10 Portfolio',
      message: 'Double-click desktop icons or use the Start Menu to explore projects.',
      time: 'Just now',
    },
  ]);

  const addNotification = useCallback((app, title, message) => {
    setNotifications((prev) => [
      {
        id: Date.now(),
        app,
        title,
        message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
  }, []);

  const loadGithub = useCallback(async (username, refresh = false) => {
    setGhLoading(true);
    setGhError('');
    try {
      const data = await fetchGithubData(username, refresh);
      setRepos(data.repos || []);
      if (data.user) {
        setGithubUser(data.user);
        setPortfolio((prev) => ({
          ...prev,
          avatar_url: data.user.avatar_url || prev.avatar_url,
        }));
      }
    } catch (err) {
      setGhError(err.message);
    } finally {
      setGhLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio().then((data) => {
      setPortfolio((prev) => ({ ...prev, ...data }));
      loadGithub(data.github_username || DEFAULT_PORTFOLIO.github_username);
    });
  }, [loadGithub]);

  const handleSavePortfolio = async (patch) => {
    setPortfolio((prev) => ({ ...prev, ...patch }));
    try {
      const updated = await updatePortfolio(patch);
      if (updated && updated.portfolio) {
        setPortfolio((prev) => ({ ...prev, ...updated.portfolio }));
      }
    } catch {
      // Keep local state if backend is temporarily unreachable
    }
  };

  const apps = useMemo(
    () => [
      { id: 'this-pc', title: 'This PC', icon: <ThisPCIcon className="w-full h-full" />, defaultSize: { w: 760, h: 480 } },
      { id: 'projects', title: 'GitHub Projects', icon: <ProjectsIcon className="w-full h-full" />, defaultSize: { w: 860, h: 540 } },
      { id: 'about', title: 'About Me', icon: <AboutIcon className="w-full h-full" />, defaultSize: { w: 760, h: 540 } },
      { id: 'terminal', title: 'Command Prompt', icon: <TerminalIcon className="w-full h-full" />, defaultSize: { w: 680, h: 420 } },
      { id: 'mail', title: 'Mail', icon: <MailIcon className="w-full h-full" />, defaultSize: { w: 760, h: 500 } },
      { id: 'notepad', title: 'Resume.txt - Notepad', icon: <NotepadIcon className="w-full h-full" />, defaultSize: { w: 640, h: 460 } },
      { id: 'settings', title: 'Settings', icon: <SettingsIcon className="w-full h-full" />, defaultSize: { w: 740, h: 500 } },
      { id: 'recycle', title: 'Recycle Bin', icon: <RecycleBinIcon className="w-full h-full" />, defaultSize: { w: 580, h: 380 } },
    ],
    []
  );

  const closeAllFlyouts = () => {
    setStartOpen(false);
    setSearchOpen(false);
    setActionCenterOpen(false);
    setCalendarOpen(false);
    setContextMenu(null);
  };

  const openApp = useCallback(
    (appId) => {
      closeAllFlyouts();
      setTaskViewOpen(false);

      setWindows((prev) => {
        const existing = prev.find((w) => w.appId === appId);
        const nextZ = topZ + 1;
        setTopZ(nextZ);

        if (existing) {
          setActiveWindowId(existing.id);
          return prev.map((w) =>
            w.id === existing.id ? { ...w, minimized: false, zIndex: nextZ } : w
          );
        }

        const app = apps.find((a) => a.id === appId);
        if (!app) return prev;
        const offset = (prev.length % 6) * 28;
        const newWin = {
          id: `win-${appId}-${Date.now()}`,
          appId,
          title: app.title,
          x: Math.min(80 + offset, Math.max(20, window.innerWidth - app.defaultSize.w - 20)),
          y: Math.min(36 + offset, Math.max(16, window.innerHeight - app.defaultSize.h - 60)),
          width: Math.min(app.defaultSize.w, window.innerWidth - 24),
          height: Math.min(app.defaultSize.h, window.innerHeight - 64),
          minimized: false,
          maximized: isMobileViewport(),
          zIndex: nextZ,
        };
        setActiveWindowId(newWin.id);
        return [...prev, newWin];
      });
    },
    [apps, topZ]
  );

  const openProjectDescription = useCallback(
    (repo) => {
      closeAllFlyouts();
      const content = [
        `PROJECT: ${repo.name}`,
        `====================================================================`,
        `Repository : ${repo.html_url}`,
        repo.homepage ? `Live Demo  : ${repo.homepage}` : null,
        `Language   : ${repo.language || 'N/A'}`,
        `Stars      : ${repo.stargazers_count}   |   Forks: ${repo.forks_count}`,
        `Updated    : ${new Date(repo.updated_at).toLocaleDateString()}`,
        repo.topics?.length ? `Topics     : ${repo.topics.join(', ')}` : null,
        '',
        'DESCRIPTION',
        '--------------------------------------------------------------------',
        repo.description || 'No description provided on GitHub.',
        '',
        'HOW TO PREVIEW',
        '--------------------------------------------------------------------',
        `Double-click "index.html" inside the ${repo.name} directory to open`,
        'the interactive webpage preview in Microsoft Edge.',
      ]
        .filter((l) => l !== null)
        .join('\n');

      const nextZ = topZ + 1;
      setTopZ(nextZ);
      const winId = `win-desc-${repo.id}`;
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === winId);
        if (existing) {
          setActiveWindowId(winId);
          return prev.map((w) =>
            w.id === winId ? { ...w, minimized: false, zIndex: nextZ, payload: { content } } : w
          );
        }
        const offset = (prev.length % 5) * 26;
        const newWin = {
          id: winId,
          appId: 'notepad-doc',
          title: `${repo.name} - description.txt - Notepad`,
          x: Math.min(140 + offset, Math.max(20, window.innerWidth - 620)),
          y: Math.min(64 + offset, Math.max(20, window.innerHeight - 480)),
          width: Math.min(600, window.innerWidth - 24),
          height: Math.min(430, window.innerHeight - 64),
          minimized: false,
          maximized: isMobileViewport(),
          zIndex: nextZ,
          payload: { content },
        };
        setActiveWindowId(winId);
        return [...prev, newWin];
      });
    },
    [topZ]
  );

  const openProjectPreview = useCallback(
    (repo) => {
      closeAllFlyouts();
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      const winId = `win-preview-${repo.id}`;
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === winId);
        if (existing) {
          setActiveWindowId(winId);
          return prev.map((w) =>
            w.id === winId ? { ...w, minimized: false, zIndex: nextZ, payload: { repo } } : w
          );
        }
        const offset = (prev.length % 5) * 26;
        const newWin = {
          id: winId,
          appId: 'project-preview',
          title: `${repo.name}/index.html - Microsoft Edge`,
          x: Math.min(100 + offset, Math.max(20, window.innerWidth - 820)),
          y: Math.min(36 + offset, Math.max(16, window.innerHeight - 540)),
          width: Math.min(820, window.innerWidth - 24),
          height: Math.min(520, window.innerHeight - 64),
          minimized: false,
          maximized: isMobileViewport(),
          zIndex: nextZ,
          payload: { repo },
        };
        setActiveWindowId(winId);
        return [...prev, newWin];
      });
    },
    [topZ]
  );

  const handleTaskbarAppClick = (appId) => {
    closeAllFlyouts();
    const existing = windows.find((w) => w.appId === appId);
    if (!existing) {
      openApp(appId);
      return;
    }
    if (existing.id === activeWindowId && !existing.minimized) {
      setWindows((prev) =>
        prev.map((w) => (w.id === existing.id ? { ...w, minimized: true } : w))
      );
    } else {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setActiveWindowId(existing.id);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, zIndex: nextZ } : w
        )
      );
    }
  };

  const focusWindow = (id) => {
    if (activeWindowId === id) return;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveWindowId(id);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  };

  const closeWindow = (id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const minimizeWindow = (id) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  };

  const maximizeWindow = (id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  };

  const updateWindowBounds = (id, bounds) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...bounds } : w)));
  };

  const cycleWallpaper = () => {
    const idx = WALLPAPERS.findIndex((w) => w.id === portfolio.wallpaper);
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
    handleSavePortfolio({ wallpaper: next.id });
  };

  const darkMode = portfolio?.dark_mode !== false;
  const accentColor = portfolio?.accent_color || '#0078D7';
  const wallpaper = WALLPAPERS.find((w) => w.id === portfolio?.wallpaper) || WALLPAPERS[0];

  const renderAppContent = (win) => {
    switch (win.appId) {
      case 'projects':
        return (
          <ProjectsApp
            repos={repos}
            githubUser={githubUser}
            loading={ghLoading}
            error={ghError}
            darkMode={darkMode}
            accentColor={accentColor}
            onRefresh={() => loadGithub(portfolio.github_username, true)}
            onOpenDescription={openProjectDescription}
            onOpenPreview={openProjectPreview}
          />
        );
      case 'about':
        return (
          <AboutApp
            portfolio={portfolio}
            githubUser={githubUser}
            repos={repos}
            darkMode={darkMode}
            accentColor={accentColor}
            onOpenApp={openApp}
          />
        );
      case 'this-pc':
        return (
          <ThisPCApp
            portfolio={portfolio}
            repos={repos}
            darkMode={darkMode}
            accentColor={accentColor}
            onOpenApp={openApp}
          />
        );
      case 'terminal':
        return (
          <TerminalApp
            portfolio={portfolio}
            repos={repos}
            onOpenApp={openApp}
            onClose={() => closeWindow(win.id)}
          />
        );
      case 'mail':
        return (
          <MailApp
            portfolio={portfolio}
            darkMode={darkMode}
            accentColor={accentColor}
            onNotify={addNotification}
          />
        );
      case 'notepad':
        return <NotepadApp portfolio={portfolio} repos={repos} darkMode={darkMode} />;
      case 'notepad-doc':
        return (
          <NotepadApp
            portfolio={portfolio}
            repos={repos}
            initialContent={win.payload?.content}
            darkMode={darkMode}
          />
        );
      case 'project-preview':
        return (
          <ProjectPreviewApp
            repo={win.payload?.repo}
            portfolio={portfolio}
            darkMode={darkMode}
            accentColor={accentColor}
            onOpenDescription={openProjectDescription}
          />
        );
      case 'settings':
        return (
          <SettingsApp
            portfolio={portfolio}
            darkMode={darkMode}
            accentColor={accentColor}
            onSavePortfolio={handleSavePortfolio}
            onRefreshGithub={loadGithub}
            onToggleDarkMode={() => handleSavePortfolio({ dark_mode: !darkMode })}
          />
        );
      case 'recycle':
        return <RecycleBinApp darkMode={darkMode} />;
      default:
        return null;
    }
  };

  const searchResultsApps = apps.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const searchResultsRepos = searchQuery.trim()
    ? repos.filter((r) => r.name.toLowerCase().includes(searchQuery.trim().toLowerCase())).slice(0, 5)
    : [];

  return (
    <div
      className="relative w-screen h-[100dvh] overflow-hidden select-none"
      style={wallpaper.style}
      onClick={() => {
        setSelectedIcon(null);
        closeAllFlyouts();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        closeAllFlyouts();
        setContextMenu({
          x: Math.min(e.clientX, window.innerWidth - 200),
          y: Math.min(e.clientY, window.innerHeight - 230),
        });
      }}
    >
      {wallpaper.hasHeroBeams && <HeroWindowBeams light={wallpaper.lightBeams} />}

      {locked && <LockScreen portfolio={portfolio} onUnlock={() => setLocked(false)} />}

      {/* Desktop Icons Grid */}
      <div className="relative z-10 p-3 grid grid-cols-3 sm:grid-cols-none sm:grid-flow-col sm:grid-rows-[repeat(auto-fill,94px)] gap-1.5 sm:gap-1 w-full sm:w-fit h-[calc(100dvh-40px)] content-start justify-items-center sm:justify-items-start overflow-y-auto">
        {apps.map((app) => {
          const isSelected = selectedIcon === app.id;
          return (
            <button
              key={app.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isMobileViewport()) {
                  openApp(app.id);
                } else {
                  setSelectedIcon(app.id);
                  closeAllFlyouts();
                }
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(app.id);
              }}
              className={`w-[84px] h-[90px] p-1.5 flex flex-col items-center justify-start gap-1 text-center text-white border transition-colors cursor-default ${
                isSelected
                  ? 'bg-sky-500/30 border-sky-300/60'
                  : 'border-transparent hover:bg-white/12 hover:border-white/20'
              }`}
            >
              <div className="w-10 h-10 flex items-center justify-center drop-shadow-md">
                {app.icon}
              </div>
              <span
                className="text-[11px] leading-tight line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
              >
                {app.title.replace(' - Notepad', '')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Open Windows */}
      {windows.map((win) => {
        const app = apps.find((a) => a.id === win.appId);
        const winIcon =
          app?.icon ||
          (win.appId === 'notepad-doc' ? (
            <NotepadIcon className="w-full h-full" />
          ) : win.appId === 'project-preview' ? (
            <HtmlFileIcon className="w-full h-full" />
          ) : null);
        return (
          <WindowFrame
            key={win.id}
            win={win}
            isActive={activeWindowId === win.id}
            darkMode={darkMode}
            accentColor={accentColor}
            icon={winIcon}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onMaximize={() => maximizeWindow(win.id)}
            onUpdateBounds={updateWindowBounds}
          >
            {renderAppContent(win)}
          </WindowFrame>
        );
      })}

      {/* Desktop Right-Click Context Menu */}
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          className="fixed z-[5200] w-52 bg-[#252528]/95 backdrop-blur-xl border border-white/15 text-white text-xs py-1 shadow-2xl animate-win10-pop"
        >
          <button
            type="button"
            onClick={() => {
              loadGithub(portfolio.github_username, true);
              setContextMenu(null);
            }}
            className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh GitHub Repos</span>
          </button>
          <button
            type="button"
            onClick={() => {
              cycleWallpaper();
              setContextMenu(null);
            }}
            className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
          >
            <Image className="w-3.5 h-3.5" />
            <span>Next Desktop Wallpaper</span>
          </button>
          <div className="my-1 border-t border-white/10" />
          <button
            type="button"
            onClick={() => openApp('projects')}
            className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Open GitHub Projects</span>
          </button>
          <button
            type="button"
            onClick={() => openApp('terminal')}
            className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Open Command Prompt</span>
          </button>
          <div className="my-1 border-t border-white/10" />
          <button
            type="button"
            onClick={() => openApp('settings')}
            className="w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-white/10 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Personalize</span>
          </button>
        </div>
      )}

      {/* Search Flyout */}
      {searchOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-10 left-0 sm:left-12 z-[5100] w-full sm:w-[460px] h-[65dvh] sm:h-[440px] bg-[#1c1c1f]/95 backdrop-blur-2xl border border-white/15 text-white p-4 shadow-2xl flex flex-col animate-win10-slide-up"
        >
          <div className="md:hidden mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type here to search apps or repos..."
              autoFocus
              className="w-full px-3 py-2 text-xs bg-white/10 border border-white/15 text-white outline-none"
            />
          </div>
          <div className="text-xs font-semibold text-gray-300 mb-3">
            {searchQuery.trim() ? `Results for "${searchQuery}"` : 'Top apps'}
          </div>
          <div className="flex-1 overflow-y-auto space-y-1">
            {searchResultsApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  openApp(app.id);
                  setSearchQuery('');
                }}
                className="w-full px-3 py-2 flex items-center gap-3 text-left text-xs hover:bg-white/10 cursor-pointer"
              >
                <div className="w-6 h-6 shrink-0">{app.icon}</div>
                <span>{app.title}</span>
              </button>
            ))}

            {searchResultsRepos.length > 0 && (
              <>
                <div className="pt-3 pb-1 text-[11px] font-semibold uppercase text-gray-400">
                  GitHub Repositories
                </div>
                {searchResultsRepos.map((repo) => (
                  <button
                    key={repo.id}
                    type="button"
                    onClick={() => {
                      openApp('projects');
                      setSearchQuery('');
                    }}
                    className="w-full px-3 py-2 flex items-center justify-between text-left text-xs hover:bg-white/10 cursor-pointer"
                  >
                    <span className="text-sky-400 truncate">{repo.name}</span>
                    <span className="text-[11px] text-gray-400">{repo.language || 'Repo'}</span>
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* Calendar Flyout */}
      {calendarOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-10 right-2 sm:right-0 z-[5100] w-[calc(100vw-16px)] sm:w-80 bg-[#1c1c1f]/95 backdrop-blur-2xl border border-white/15 text-white p-5 shadow-2xl animate-win10-slide-up"
        >
          <div className="text-3xl font-light">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="text-xs text-sky-400 mt-1 pb-4 border-b border-white/10">
            {new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <div className="mt-4 text-xs text-gray-300">
            Portfolio OS — React + Laravel + MongoDB
          </div>
        </div>
      )}

      {/* Task View Overlay */}
      {taskViewOpen && (
        <div
          onClick={() => setTaskViewOpen(false)}
          className="fixed inset-0 bottom-10 z-[5050] bg-black/65 backdrop-blur-xl p-8 overflow-y-auto animate-win10-pop"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-lg font-light text-white mb-6">Open Windows ({windows.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {windows.map((win) => {
                const app = apps.find((a) => a.id === win.appId);
                return (
                  <div
                    key={win.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      openApp(win.appId);
                    }}
                    className="bg-[#252528] border border-white/15 hover:border-sky-400 p-3 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-xs text-white truncate">
                        <div className="w-4 h-4">{app?.icon}</div>
                        <span className="truncate">{win.title}</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          closeWindow(win.id);
                        }}
                        className="p-1 hover:bg-red-600 text-gray-300 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="h-28 bg-[#161618] flex items-center justify-center">
                      <div className="w-12 h-12 opacity-80">{app?.icon}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Start Menu */}
      {startOpen && (
        <StartMenu
          apps={apps}
          portfolio={portfolio}
          repos={repos}
          accentColor={accentColor}
          onOpenApp={openApp}
          onLock={() => setLocked(true)}
          onRestart={() => {
            setLocked(true);
            loadGithub(portfolio.github_username, true);
          }}
          onClose={() => setStartOpen(false)}
        />
      )}

      {/* Action Center */}
      {actionCenterOpen && (
        <ActionCenter
          notifications={notifications}
          darkMode={darkMode}
          accentColor={accentColor}
          onClearNotifications={() => setNotifications([])}
          onToggleDarkMode={() => handleSavePortfolio({ dark_mode: !darkMode })}
          onCycleWallpaper={cycleWallpaper}
          onRefreshGithub={() => loadGithub(portfolio.github_username, true)}
          onOpenSettings={() => openApp('settings')}
          onLock={() => setLocked(true)}
          onClose={() => setActionCenterOpen(false)}
        />
      )}

      {/* Windows 10 Taskbar */}
      <Taskbar
        apps={apps}
        windows={windows}
        activeWindowId={activeWindowId}
        startOpen={startOpen}
        searchOpen={searchOpen}
        actionCenterOpen={actionCenterOpen}
        calendarOpen={calendarOpen}
        searchQuery={searchQuery}
        accentColor={accentColor}
        unreadCount={notifications.length}
        onToggleStart={(e) => {
          e?.stopPropagation();
          setStartOpen((v) => !v);
          setSearchOpen(false);
          setActionCenterOpen(false);
          setCalendarOpen(false);
        }}
        onToggleSearch={(force) => {
          setSearchOpen((v) => (typeof force === 'boolean' ? force : !v));
          setStartOpen(false);
          setActionCenterOpen(false);
          setCalendarOpen(false);
        }}
        onSearchChange={setSearchQuery}
        onToggleTaskView={(e) => {
          e?.stopPropagation();
          closeAllFlyouts();
          setTaskViewOpen((v) => !v);
        }}
        onToggleActionCenter={(e) => {
          e?.stopPropagation();
          setActionCenterOpen((v) => !v);
          setStartOpen(false);
          setSearchOpen(false);
          setCalendarOpen(false);
        }}
        onToggleCalendar={(e) => {
          e?.stopPropagation();
          setCalendarOpen((v) => !v);
          setStartOpen(false);
          setSearchOpen(false);
          setActionCenterOpen(false);
        }}
        onAppClick={handleTaskbarAppClick}
        onShowDesktop={() => {
          closeAllFlyouts();
          setWindows((prev) => prev.map((w) => ({ ...w, minimized: true })));
        }}
      />
    </div>
  );
}
