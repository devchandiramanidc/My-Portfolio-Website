import React, { useRef, useState } from 'react';

export default function WindowFrame({
  win,
  isActive,
  darkMode,
  accentColor,
  icon,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onUpdateBounds,
  children,
}) {
  const dragRef = useRef(null);
  const [resizing, setResizing] = useState(false);

  if (win.minimized) return null;

  const handleTitleMouseDown = (e) => {
    if (e.button !== 0) return;
    onFocus();
    if (win.maximized) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.x;
    const origY = win.y;

    const onMouseMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const nextY = Math.max(0, Math.min(window.innerHeight - 60, origY + dy));
      const nextX = Math.max(-win.width + 120, Math.min(window.innerWidth - 120, origX + dx));
      onUpdateBounds(win.id, { x: nextX, y: nextY });
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleResizeMouseDown = (direction, e) => {
    e.stopPropagation();
    e.preventDefault();
    onFocus();
    if (win.maximized) return;
    setResizing(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const { x, y, width, height } = win;
    const minW = 380;
    const minH = 260;

    const onMouseMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      let nextX = x;
      let nextY = y;
      let nextW = width;
      let nextH = height;

      if (direction.includes('e')) nextW = Math.max(minW, width + dx);
      if (direction.includes('s')) nextH = Math.max(minH, height + dy);
      if (direction.includes('w')) {
        const w = Math.max(minW, width - dx);
        nextX = x + (width - w);
        nextW = w;
      }
      if (direction.includes('n')) {
        const h = Math.max(minH, height - dy);
        nextY = Math.max(0, y + (height - h));
        nextH = h;
      }

      onUpdateBounds(win.id, { x: nextX, y: nextY, width: nextW, height: nextH });
    };

    const onMouseUp = () => {
      setResizing(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const style = win.maximized
    ? {
        left: 0,
        top: 0,
        width: '100%',
        height: 'calc(100dvh - 40px)',
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  const frameBorder = isActive
    ? accentColor || '#0078D7'
    : darkMode
    ? '#333333'
    : '#b5b5b5';

  const titleBg = darkMode
    ? isActive
      ? '#1f1f1f'
      : '#2b2b2b'
    : isActive
    ? '#ffffff'
    : '#f2f2f2';

  const bodyBg = darkMode ? '#191919' : '#ffffff';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';

  return (
    <div
      ref={dragRef}
      onMouseDown={onFocus}
      style={{
        ...style,
        borderColor: frameBorder,
        boxShadow: isActive
          ? '0 14px 38px rgba(0, 0, 0, 0.48)'
          : '0 6px 18px rgba(0, 0, 0, 0.28)',
      }}
      className={`fixed flex flex-col border ${
        win.maximized ? 'border-0' : 'border'
      } ${textColor} ${resizing ? '' : 'transition-[box-shadow] duration-150'} animate-win10-pop`}
    >
      {/* Windows 10 Title Bar (32px) */}
      <div
        onMouseDown={handleTitleMouseDown}
        onDoubleClick={onMaximize}
        style={{ backgroundColor: titleBg }}
        className="h-8 flex items-center justify-between pl-2.5 select-none shrink-0"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-4 h-4 flex items-center justify-center shrink-0">{icon}</div>
          <span
            className={`text-xs truncate ${
              isActive
                ? darkMode
                  ? 'text-white'
                  : 'text-gray-900'
                : darkMode
                ? 'text-gray-400'
                : 'text-gray-500'
            }`}
          >
            {win.title}
          </span>
        </div>

        {/* Authentic Windows 10 Caption Buttons */}
        <div
          className="flex items-center h-full shrink-0"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onMinimize}
            title="Minimize"
            className={`w-[46px] h-full flex items-center justify-center transition-colors ${
              darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-black/10 text-gray-800'
            }`}
          >
            <svg className="w-2.5 h-2.5" viewBox="0 0 10 10">
              <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onMaximize}
            title={win.maximized ? 'Restore Down' : 'Maximize'}
            className={`w-[46px] h-full flex items-center justify-center transition-colors ${
              darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-black/10 text-gray-800'
            }`}
          >
            {win.maximized ? (
              <svg className="w-2.5 h-2.5" viewBox="0 0 10 10" fill="none">
                <rect x="2.5" y="0.5" width="7" height="7" stroke="currentColor" strokeWidth="1" />
                <rect
                  x="0.5"
                  y="2.5"
                  width="7"
                  height="7"
                  fill={titleBg}
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            ) : (
              <svg className="w-2.5 h-2.5" viewBox="0 0 10 10" fill="none">
                <rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor" strokeWidth="1" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Close"
            className={`w-[46px] h-full flex items-center justify-center transition-colors hover:bg-[#E81123] hover:text-white ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            <svg className="w-2.5 h-2.5" viewBox="0 0 10 10">
              <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" strokeWidth="1.1" />
              <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div
        style={{ backgroundColor: bodyBg }}
        className="flex-1 min-h-0 overflow-hidden relative"
      >
        {children}
      </div>

      {/* 8-directional Resize Handles */}
      {!win.maximized && (
        <>
          <div onMouseDown={(e) => handleResizeMouseDown('n', e)} className="absolute top-0 left-2 right-2 h-1 cursor-ns-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('s', e)} className="absolute bottom-0 left-2 right-2 h-1 cursor-ns-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('w', e)} className="absolute left-0 top-2 bottom-2 w-1 cursor-ew-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('e', e)} className="absolute right-0 top-2 bottom-2 w-1 cursor-ew-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('nw', e)} className="absolute top-0 left-0 w-2 h-2 cursor-nwse-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('ne', e)} className="absolute top-0 right-0 w-2 h-2 cursor-nesw-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('sw', e)} className="absolute bottom-0 left-0 w-2 h-2 cursor-nesw-resize" />
          <div onMouseDown={(e) => handleResizeMouseDown('se', e)} className="absolute bottom-0 right-0 w-2 h-2 cursor-nwse-resize" />
        </>
      )}
    </div>
  );
}
