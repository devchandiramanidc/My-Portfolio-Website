import React, { useState } from 'react';
import { ExternalLink, Globe, Star, GitFork, Code2, FileText, RefreshCw } from 'lucide-react';

export default function ProjectPreviewApp({ repo, portfolio, darkMode, accentColor, onOpenDescription }) {
  const [mode, setMode] = useState(repo?.homepage ? 'live' : 'preview');

  if (!repo) return null;

  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const toolbarBg = darkMode ? 'bg-[#252528]' : 'bg-[#f3f3f3]';

  return (
    <div className="h-full flex flex-col text-sm">
      {/* Microsoft Edge Address Bar */}
      <div className={`px-3 py-2 border-b ${borderCls} ${toolbarBg} flex flex-wrap items-center gap-2`}>
        <div className={`flex-1 min-w-[160px] flex items-center gap-2 px-3 py-1 rounded-full border ${borderCls} ${darkMode ? 'bg-[#141414]' : 'bg-white'} text-xs min-w-0`}>
          <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="truncate text-gray-300">
            {mode === 'live' && repo.homepage
              ? repo.homepage
              : `file:///C:/Projects/${repo.name}/index.html`}
          </span>
        </div>

        {repo.homepage && (
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'live' ? 'preview' : 'live'))}
            className={`px-2.5 py-1 text-xs border ${borderCls} hover:bg-white/10 cursor-pointer flex items-center gap-1`}
          >
            <RefreshCw className="w-3 h-3" />
            <span>{mode === 'live' ? 'Card Preview' : 'Live Demo'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onOpenDescription?.(repo)}
          className={`px-2.5 py-1 text-xs border ${borderCls} hover:bg-white/10 cursor-pointer flex items-center gap-1`}
        >
          <FileText className="w-3 h-3 text-sky-400" />
          <span>description.txt</span>
        </button>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          style={{ backgroundColor: accentColor || '#0078D7' }}
          className="px-3 py-1 text-xs text-white flex items-center gap-1.5 hover:brightness-110 shrink-0"
        >
          <ExternalLink className="w-3 h-3" />
          <span>GitHub</span>
        </a>
      </div>

      {/* Browser Viewport */}
      {mode === 'live' && repo.homepage ? (
        <div className="flex-1 bg-white relative">
          <iframe
            src={repo.homepage}
            title={repo.name}
            className="w-full h-full border-0"
          />
        </div>
      ) : (
        <div
          className="flex-1 overflow-y-auto p-6 sm:p-10 text-white"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(0, 120, 215, 0.35), transparent 55%), radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.22), transparent 55%), #0f172a',
          }}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs bg-sky-500/20 border border-sky-400/30 text-sky-300">
              <Code2 className="w-3.5 h-3.5" />
              <span>{repo.language || 'Web Project'} • index.html Preview</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                {repo.name}
              </h1>
              <p className="text-base text-slate-300 mt-3 leading-relaxed">
                {repo.description ||
                  `Interactive web project by ${portfolio?.name || 'Dev Chandiramani'} (@${portfolio?.github_username || 'devchandiramanidc'}).`}
              </p>
            </div>

            {/* Stats & Metadata */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase text-slate-400">Stars</div>
                <div className="text-xl font-semibold flex items-center gap-1.5 mt-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {repo.stargazers_count}
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase text-slate-400">Forks</div>
                <div className="text-xl font-semibold flex items-center gap-1.5 mt-1">
                  <GitFork className="w-4 h-4 text-emerald-400" />
                  {repo.forks_count}
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase text-slate-400">Updated</div>
                <div className="text-sm font-medium mt-2">
                  {new Date(repo.updated_at).toLocaleDateString()}
                </div>
              </div>
            </div>

            {repo.topics && repo.topics.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {repo.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 text-xs bg-white/10 border border-white/15 text-sky-200"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: accentColor || '#0078D7' }}
                className="px-5 py-2.5 text-xs font-medium text-white flex items-center gap-2 hover:brightness-110"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Repository on GitHub</span>
              </a>
              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 text-xs font-medium bg-white/10 hover:bg-white/15 border border-white/20 text-white flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>Open Live Deployment</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
