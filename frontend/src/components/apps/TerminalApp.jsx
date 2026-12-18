import React, { useState, useRef, useEffect } from 'react';

export default function TerminalApp({ portfolio, repos, onOpenApp, onClose }) {
  const [history, setHistory] = useState([
    'Microsoft Windows [Version 10.0.19045.4651]',
    '(c) Portfolio OS. All rights reserved.',
    '',
    `Type "help" to see available commands.`,
    '',
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cmdIdx, setCmdIdx] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    const promptLine = `C:\\Users\\${(portfolio?.github_username || 'dev').toLowerCase()}> ${raw}`;
    if (!trimmed) {
      setHistory((h) => [...h, promptLine]);
      return;
    }

    setCmdHistory((prev) => [trimmed, ...prev]);
    setCmdIdx(-1);

    const [cmd, ...args] = trimmed.split(/\s+/);
    const lower = cmd.toLowerCase();
    let output = [];

    switch (lower) {
      case 'help':
        output = [
          'Available commands:',
          '  whoami      - Display portfolio owner info',
          '  projects    - List fetched GitHub repositories',
          '  skills      - List technical skills',
          '  neofetch    - System & stack information',
          '  open <app>  - Open app (projects, about, mail, settings, notepad)',
          '  date        - Show current date and time',
          '  cls         - Clear the terminal screen',
          '  exit        - Close Command Prompt',
        ];
        break;
      case 'whoami':
        output = [
          `${portfolio?.name || 'Developer'} — ${portfolio?.title || 'Full-Stack Developer'}`,
          `GitHub: https://github.com/${portfolio?.github_username || 'octocat'}`,
          `Location: ${portfolio?.location || 'Earth'}`,
        ];
        break;
      case 'projects':
        if (repos.length === 0) {
          output = ['No repositories loaded yet.'];
        } else {
          output = [
            `Found ${repos.length} repositories for @${portfolio?.github_username}:`,
            ...repos.slice(0, 12).map(
              (r) => `  * ${r.name.padEnd(24, ' ')} [★ ${r.stargazers_count}] ${r.language || 'N/A'}`
            ),
            repos.length > 12 ? `  ...and ${repos.length - 12} more (run "open projects")` : '',
          ].filter(Boolean);
        }
        break;
      case 'skills':
        output = (portfolio?.skills || []).map(
          (s) => `  ${s.name.padEnd(24, ' ')} ${'█'.repeat(Math.round(s.level / 10))} ${s.level}%`
        );
        break;
      case 'neofetch':
        output = [
          '   ████████  ████████    OS: Windows 10 Portfolio Edition',
          '   ████████  ████████    Frontend: React 19 + Tailwind CSS',
          '   ████████  ████████    Backend: Laravel 12 REST API',
          '                         Database: MongoDB 8.2',
          '   ████████  ████████    GitHub: @' + (portfolio?.github_username || 'octocat'),
          '   ████████  ████████    Repos Synced: ' + repos.length,
        ];
        break;
      case 'open': {
        const target = (args[0] || '').toLowerCase();
        const valid = ['projects', 'about', 'mail', 'settings', 'notepad', 'this-pc', 'recycle'];
        if (valid.includes(target)) {
          onOpenApp(target);
          output = [`Opening ${target}...`];
        } else {
          output = [`Unknown app "${target}". Try: ${valid.join(', ')}`];
        }
        break;
      }
      case 'date':
        output = [new Date().toString()];
        break;
      case 'cls':
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        onClose();
        return;
      default:
        output = [`'${cmd}' is not recognized as an internal or external command. Type "help".`];
    }

    setHistory((h) => [...h, promptLine, ...output, '']);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && cmdIdx < cmdHistory.length - 1) {
        const nextIdx = cmdIdx + 1;
        setCmdIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIdx > 0) {
        const nextIdx = cmdIdx - 1;
        setCmdIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setCmdIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full bg-[#0c0c0c] text-[#cccccc] font-mono text-xs p-3 overflow-y-auto select-text cursor-text"
    >
      {history.map((line, i) => (
        <pre key={i} className="whitespace-pre-wrap leading-5 font-mono">
          {line}
        </pre>
      ))}
      <div className="flex items-center gap-1.5 leading-5">
        <span className="text-sky-400 shrink-0">
          C:\Users\{(portfolio?.github_username || 'dev').toLowerCase()}&gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent outline-none text-white font-mono"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
