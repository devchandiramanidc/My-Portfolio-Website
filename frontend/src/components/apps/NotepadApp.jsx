import React, { useState, useEffect } from 'react';

export default function NotepadApp({ portfolio, repos, initialContent, darkMode }) {
  const buildResumeText = () => [
    `====================================================================`,
    `                         ${(portfolio?.name || 'DEV CHANDIRAMANI').toUpperCase()}`,
    `        ${portfolio?.email || 'devchandiramani.dc@gmail.com'} | ${portfolio?.phone || '9028338338'}`,
    `        GitHub: https://github.com/${portfolio?.github_username || 'devchandiramanidc'}`,
    `====================================================================`,
    '',
    'EDUCATION',
    ...(portfolio?.education || []).flatMap((ed) => [
      `• ${ed.degree}`,
      `  ${ed.institution} | ${ed.period}`,
      `  ${ed.score}`,
      '',
    ]),
    'SKILLS',
    '  Languages  : CSS, HTML, Java, JavaScript, UI/UX, Testing',
    '  Libraries  : React',
    '  Tools      : VS Code, Git, GitLab, IntelliJ IDEA, WebStorm, Figma, Canva',
    '  Databases  : MySQL, MongoDB',
    '  Frameworks : Laravel, Tailwind CSS, Bootstrap, Selenium, Cypress, Cucumber, TestNG',
    '',
    'WORK EXPERIENCE',
    ...(portfolio?.experience || []).flatMap((e) => [
      `• ${e.company} — ${e.role} (${e.period})`,
      `  ${e.summary}`,
      '',
    ]),
    'PROJECTS',
    ...(portfolio?.resume_projects || []).flatMap((p) => [
      `• ${p.name} | ${p.stack}`,
      ...p.points.map((pt) => `    - ${pt}`),
      '',
    ]),
    `GITHUB REPOSITORIES (${repos.length} synced)`,
    ...repos.map((r) => `• ${r.name} [${r.language || 'Code'}] — ${r.description || 'No description'}`),
  ].join('\n');

  const [text, setText] = useState(initialContent ?? buildResumeText());

  useEffect(() => {
    if (initialContent !== undefined) {
      setText(initialContent);
    }
  }, [initialContent]);

  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const lines = text.split('\n').length;

  return (
    <div className="h-full flex flex-col text-xs">
      {/* Classic Notepad Menu Bar */}
      <div className={`px-3 py-1 border-b ${borderCls} flex items-center gap-4 text-[11px]`}>
        <span className="hover:underline cursor-default">File</span>
        <span className="hover:underline cursor-default">Edit</span>
        <span className="hover:underline cursor-default">Format</span>
        <span className="hover:underline cursor-default">View</span>
        <span className="hover:underline cursor-default">Help</span>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        className={`flex-1 w-full p-3 font-mono text-xs leading-5 outline-none resize-none select-text ${
          darkMode ? 'bg-[#1e1e1e] text-gray-100' : 'bg-white text-gray-900'
        }`}
      />

      {/* Notepad Status Bar */}
      <div
        className={`px-3 py-1 border-t ${borderCls} flex items-center justify-end gap-6 text-[11px] ${
          darkMode ? 'bg-[#252528] text-gray-400' : 'bg-[#f3f3f3] text-gray-600'
        }`}
      >
        <span>Ln {lines}, Col 1</span>
        <span>100%</span>
        <span>Windows (CRLF)</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
