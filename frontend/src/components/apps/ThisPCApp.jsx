import React from 'react';
import { HardDrive, ChevronRight } from 'lucide-react';
import { FolderIcon, ProjectsIcon, AboutIcon, NotepadIcon, TerminalIcon } from '../Win10Icons';

export default function ThisPCApp({ portfolio, repos, darkMode, accentColor, onOpenApp }) {
  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const cardBg = darkMode ? 'bg-[#252528] hover:bg-[#2d2d32]' : 'bg-white hover:bg-gray-50';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-500';

  const folders = [
    { id: 'projects', name: 'GitHub Projects', count: `${repos.length} repositories`, icon: <ProjectsIcon className="w-9 h-9" /> },
    { id: 'about', name: 'About & Skills', count: `${(portfolio?.skills || []).length} skills`, icon: <AboutIcon className="w-9 h-9" /> },
    { id: 'notepad', name: 'Resume.txt', count: 'Text Document', icon: <NotepadIcon className="w-9 h-9" /> },
    { id: 'terminal', name: 'Command Prompt', count: 'Interactive CLI', icon: <TerminalIcon className="w-9 h-9" /> },
    { id: 'mail', name: 'Contact Inbox', count: 'Send a message', icon: <FolderIcon className="w-9 h-9" /> },
  ];

  return (
    <div className="h-full flex flex-col text-sm">
      {/* Explorer Path Bar */}
      <div className={`px-3 py-2 border-b ${borderCls} flex items-center gap-2`}>
        <div className={`flex-1 flex items-center gap-1.5 px-2.5 py-1 border ${borderCls} ${darkMode ? 'bg-[#141414]' : 'bg-white'} text-xs`}>
          <span>This PC</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className={mutedText}>{portfolio?.name || 'Portfolio'}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Folders (5) */}
        <div>
          <div className={`text-xs font-semibold mb-3 pb-1 border-b ${borderCls}`}>
            Folders ({folders.length})
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {folders.map((f) => (
              <button
                key={f.id}
                type="button"
                onDoubleClick={() => onOpenApp(f.id)}
                onClick={() => onOpenApp(f.id)}
                className={`p-3 border ${borderCls} ${cardBg} flex items-center gap-3 text-left transition-colors cursor-pointer`}
              >
                <div className="shrink-0">{f.icon}</div>
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{f.name}</div>
                  <div className={`text-[11px] truncate ${mutedText}`}>{f.count}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Devices and drives (2) */}
        <div>
          <div className={`text-xs font-semibold mb-3 pb-1 border-b ${borderCls}`}>
            Devices and drives (2)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onOpenApp('about')}
              className={`p-3.5 border ${borderCls} ${cardBg} flex items-center gap-3.5 text-left cursor-pointer`}
            >
              <HardDrive className="w-9 h-9 text-sky-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium">Local Disk (C:) — System & Bio</div>
                <div className={`h-2.5 w-full mt-1.5 ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}>
                  <div className="h-full w-[68%]" style={{ backgroundColor: accentColor || '#0078D7' }} />
                </div>
                <div className={`text-[11px] mt-1 ${mutedText}`}>React + Laravel + MongoDB</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenApp('projects')}
              className={`p-3.5 border ${borderCls} ${cardBg} flex items-center gap-3.5 text-left cursor-pointer`}
            >
              <HardDrive className="w-9 h-9 text-emerald-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium">Projects Drive (D:) — GitHub</div>
                <div className={`h-2.5 w-full mt-1.5 ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}>
                  <div className="h-full w-[42%] bg-emerald-500" />
                </div>
                <div className={`text-[11px] mt-1 ${mutedText}`}>{repos.length} live repositories synced</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
