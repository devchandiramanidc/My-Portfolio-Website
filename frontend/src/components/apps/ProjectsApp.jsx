import React, { useState, useMemo } from 'react';
import {
  Search,
  RefreshCw,
  Star,
  GitFork,
  ExternalLink,
  Code2,
  Globe,
  Clock,
  FolderGit2,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import { FolderIcon, NotepadIcon, HtmlFileIcon } from '../Win10Icons';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  PHP: '#4F5D95',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  Vue: '#41b883',
};

export default function ProjectsApp({
  repos,
  githubUser,
  loading,
  error,
  darkMode,
  accentColor,
  onRefresh,
  onOpenDescription,
  onOpenPreview,
}) {
  const [search, setSearch] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [currentFolder, setCurrentFolder] = useState(null); // null = root, or repo object
  const [selectedFile, setSelectedFile] = useState(null); // 'description.txt' | 'index.html'

  const languages = useMemo(() => {
    const set = new Set();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ['All', ...Array.from(set).sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    return repos.filter((r) => {
      const matchLang = selectedLang === 'All' || r.language === selectedLang;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q) ||
        (r.topics || []).some((t) => t.toLowerCase().includes(q));
      return matchLang && matchSearch;
    });
  }, [repos, selectedLang, search]);

  const activeRepo = currentFolder || (
    selectedRepo && filtered.find((r) => r.id === selectedRepo.id)
      ? selectedRepo
      : filtered[0] || null
  );

  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const sidebarBg = darkMode ? 'bg-[#202020]' : 'bg-[#f5f5f5]';
  const cardBg = darkMode ? 'bg-[#252528] hover:bg-[#2d2d32]' : 'bg-white hover:bg-gray-50';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-500';

  const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="h-full flex flex-col text-sm">
      {/* Explorer Toolbar / Address Bar */}
      <div className={`px-3 py-2 border-b ${borderCls} flex flex-wrap items-center gap-2`}>
        <button
          type="button"
          onClick={() => {
            setCurrentFolder(null);
            setSelectedFile(null);
          }}
          disabled={!currentFolder}
          title="Back to GitHub root"
          className={`p-1.5 border ${borderCls} disabled:opacity-35 hover:bg-white/10 cursor-pointer`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>

        <div className={`flex-1 min-w-[180px] flex items-center gap-1.5 px-2.5 py-1 border ${borderCls} ${darkMode ? 'bg-[#141414]' : 'bg-white'} text-xs`}>
          <FolderGit2 className="w-4 h-4 text-sky-500 shrink-0" />
          <button
            type="button"
            onClick={() => {
              setCurrentFolder(null);
              setSelectedFile(null);
            }}
            className="hover:underline cursor-pointer truncate"
          >
            GitHub &gt; @{githubUser?.login || 'devchandiramanidc'}
          </button>
          {currentFolder ? (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-sky-400 font-medium truncate">{currentFolder.name}</span>
            </>
          ) : (
            <span className={mutedText}>({filtered.length} directories)</span>
          )}
        </div>

        <div className={`flex items-center gap-1.5 px-2.5 py-1 border ${borderCls} ${darkMode ? 'bg-[#141414]' : 'bg-white'} w-44 sm:w-52`}>
          <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects"
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          style={{ backgroundColor: accentColor || '#0078D7' }}
          className="px-3 py-1 text-xs text-white flex items-center gap-1.5 hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Sync</span>
        </button>
      </div>

      {/* Mobile Language Filter Pills */}
      <div className={`sm:hidden px-3 py-1.5 border-b ${borderCls} ${sidebarBg} flex items-center gap-1.5 overflow-x-auto shrink-0`}>
        {languages.map((lang) => {
          const active = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => {
                setSelectedLang(lang);
                setCurrentFolder(null);
              }}
              style={active ? { backgroundColor: accentColor || '#0078D7' } : undefined}
              className={`px-2.5 py-1 text-[11px] shrink-0 border ${borderCls} ${
                active ? 'text-white border-transparent' : ''
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {/* Main 3-Pane Explorer Body */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Sidebar: Language Filters */}
        <div className={`w-40 sm:w-44 border-r ${borderCls} ${sidebarBg} p-2 overflow-y-auto hidden sm:block shrink-0`}>
          <div className={`px-2 py-1 text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
            Languages
          </div>
          <div className="mt-1 space-y-0.5">
            {languages.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setSelectedLang(lang);
                    setCurrentFolder(null);
                  }}
                  style={active ? { backgroundColor: `${accentColor || '#0078D7'}30` } : undefined}
                  className={`w-full px-2.5 py-1.5 text-left text-xs flex items-center gap-2 cursor-pointer transition-colors ${
                    active ? 'font-semibold' : darkMode ? 'hover:bg-white/5' : 'hover:bg-black/5'
                  }`}
                >
                  {lang !== 'All' && (
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: LANG_COLORS[lang] || '#8b949e' }}
                    />
                  )}
                  <span className="truncate">{lang}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center File / Directory View */}
        <div className="flex-1 min-w-0 overflow-y-auto p-3 flex flex-col">
          {error && (
            <div className="mb-3 p-2.5 text-xs bg-red-500/15 border border-red-500/40 text-red-400">
              {error}
            </div>
          )}

          {currentFolder ? (
            <div className="space-y-4">
              <div className={`text-xs ${mutedText}`}>
                Double-click a file to open it:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {/* description.txt -> Notepad */}
                <button
                  type="button"
                  onClick={() => {
                    if (isMobile()) {
                      onOpenDescription?.(currentFolder);
                    } else {
                      setSelectedFile('description.txt');
                    }
                  }}
                  onDoubleClick={() => onOpenDescription?.(currentFolder)}
                  style={
                    selectedFile === 'description.txt'
                      ? { borderColor: accentColor || '#0078D7' }
                      : undefined
                  }
                  className={`p-4 border ${borderCls} ${cardBg} flex flex-col items-center text-center gap-2 cursor-pointer transition-all`}
                >
                  <NotepadIcon className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium">description.txt</div>
                    <div className={`text-[10px] mt-0.5 ${mutedText}`}>Open in Notepad</div>
                  </div>
                </button>

                {/* index.html -> Live Preview */}
                <button
                  type="button"
                  onClick={() => {
                    if (isMobile()) {
                      onOpenPreview?.(currentFolder);
                    } else {
                      setSelectedFile('index.html');
                    }
                  }}
                  onDoubleClick={() => onOpenPreview?.(currentFolder)}
                  style={
                    selectedFile === 'index.html'
                      ? { borderColor: accentColor || '#0078D7' }
                      : undefined
                  }
                  className={`p-4 border ${borderCls} ${cardBg} flex flex-col items-center text-center gap-2 cursor-pointer transition-all`}
                >
                  <HtmlFileIcon className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium">index.html</div>
                    <div className={`text-[10px] mt-0.5 ${mutedText}`}>Double-click to Preview</div>
                  </div>
                </button>
              </div>
            </div>
          ) : loading && repos.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-gray-400">
              Fetching repositories from GitHub API...
            </div>
          ) : filtered.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-gray-400">
              No repositories match your filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              {filtered.map((repo) => {
                const isSelected = activeRepo?.id === repo.id;
                return (
                  <button
                    key={repo.id}
                    type="button"
                    onClick={() => {
                      if (isMobile()) {
                        setCurrentFolder(repo);
                        setSelectedFile(null);
                      } else {
                        setSelectedRepo(repo);
                      }
                    }}
                    onDoubleClick={() => {
                      setCurrentFolder(repo);
                      setSelectedFile(null);
                    }}
                    style={
                      isSelected
                        ? { borderColor: accentColor || '#0078D7' }
                        : undefined
                    }
                    className={`p-3 text-left border ${borderCls} ${cardBg} transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected ? 'ring-1 ring-sky-500/40' : ''
                    }`}
                  >
                    <FolderIcon className="w-9 h-9 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[13px] truncate text-sky-400">
                            {repo.name}
                          </span>
                          {repo.fork && (
                            <span className={`text-[10px] px-1.5 py-0.5 border ${borderCls} ${mutedText}`}>
                              Fork
                            </span>
                          )}
                        </div>
                        <p className={`text-xs mt-1 line-clamp-2 ${mutedText}`}>
                          {repo.description || 'Double-click folder to view description.txt & index.html'}
                        </p>
                      </div>

                      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] ${mutedText}`}>
                        {repo.language && (
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 bg-white/5 border border-white/10">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: LANG_COLORS[repo.language] || '#38bdf8' }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3 h-3 text-emerald-400" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Details Pane */}
        {activeRepo && (
          <div className={`w-64 lg:w-72 border-l ${borderCls} ${sidebarBg} p-4 overflow-y-auto hidden md:flex flex-col justify-between shrink-0`}>
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-sky-400 font-semibold text-base break-all">
                  <Code2 className="w-5 h-5 shrink-0" />
                  <span>{activeRepo.name}</span>
                </div>
                <p className={`text-xs mt-2 leading-relaxed ${mutedText}`}>
                  {activeRepo.description || 'No description provided for this repository.'}
                </p>
              </div>

              <div className={`grid grid-cols-2 gap-2 p-2.5 border ${borderCls} ${darkMode ? 'bg-black/20' : 'bg-white'}`}>
                <div>
                  <div className={`text-[10px] uppercase ${mutedText}`}>Stars</div>
                  <div className="text-sm font-semibold flex items-center gap-1 mt-0.5">
                    <Star className="w-3.5 h-3.5 text-yellow-400" />
                    {activeRepo.stargazers_count}
                  </div>
                </div>
                <div>
                  <div className={`text-[10px] uppercase ${mutedText}`}>Forks</div>
                  <div className="text-sm font-semibold flex items-center gap-1 mt-0.5">
                    <GitFork className="w-3.5 h-3.5 text-emerald-400" />
                    {activeRepo.forks_count}
                  </div>
                </div>
              </div>

              <div className={`text-xs space-y-1.5 ${mutedText}`}>
                {activeRepo.language && (
                  <div className="flex items-center justify-between">
                    <span>Primary Language</span>
                    <span className={darkMode ? 'text-white' : 'text-gray-900'}>
                      {activeRepo.language}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Updated
                  </span>
                  <span className={darkMode ? 'text-white' : 'text-gray-900'}>
                    {new Date(activeRepo.updated_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onOpenDescription?.(activeRepo)}
                className={`w-full py-2 px-3 text-xs font-medium flex items-center justify-center gap-2 border ${borderCls} hover:bg-white/10 cursor-pointer`}
              >
                <span>Open description.txt</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenPreview?.(activeRepo)}
                style={{ backgroundColor: accentColor || '#0078D7' }}
                className="w-full py-2 px-3 text-xs text-white font-medium flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Preview index.html</span>
              </button>
              <a
                href={activeRepo.html_url}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-2 px-3 text-xs font-medium flex items-center justify-center gap-2 border ${borderCls} hover:bg-white/10`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open on GitHub</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
