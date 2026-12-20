import React, { useState, useEffect } from 'react';
import { Wifi, BatteryCharging, ArrowRight } from 'lucide-react';
import { HeroWindowBeams } from './Win10Icons';
import { WALLPAPERS } from '../data/wallpapers';

export default function LockScreen({ portfolio, onUnlock }) {
  const [phase, setPhase] = useState('lock'); // 'lock' | 'signin'
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (phase === 'lock') {
        setPhase('signin');
      } else if (e.key === 'Enter') {
        onUnlock();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, onUnlock]);

  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const dateStr = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const wallpaper = WALLPAPERS.find((w) => w.id === portfolio?.wallpaper) || WALLPAPERS[0];

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col justify-between text-white select-none overflow-hidden transition-all duration-300"
      style={wallpaper.style}
      onClick={() => {
        if (phase === 'lock') setPhase('signin');
      }}
    >
      {wallpaper.hasHeroBeams && <HeroWindowBeams light={wallpaper.lightBeams} />}

      {phase === 'signin' && (
        <div className="absolute inset-0 bg-black/45 backdrop-blur-2xl transition-opacity duration-300" />
      )}

      {phase === 'lock' ? (
        <>
          <div className="relative z-10 p-6 sm:p-10 pt-16 mt-auto mb-8 sm:mb-10 animate-win10-slide-up">
            <div className="text-6xl sm:text-[84px] leading-none font-extralight tracking-tight drop-shadow-md">
              {timeStr}
            </div>
            <div className="text-xl sm:text-3xl font-light mt-2 drop-shadow">
              {dateStr}
            </div>
            <div className="mt-5 sm:mt-6 text-xs sm:text-sm text-white/75 tracking-wide">
              Tap anywhere or press any key to sign in
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-end gap-4 px-8 py-6 text-white/90">
            <Wifi className="w-5 h-5" />
            <BatteryCharging className="w-5 h-5" />
          </div>
        </>
      ) : (
        <div
          className="relative z-10 flex flex-col items-center justify-center flex-1 animate-win10-pop"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-36 h-36 rounded-full bg-white/15 border-2 border-white/30 overflow-hidden flex items-center justify-center shadow-2xl mb-5">
            {portfolio?.avatar_url ? (
              <img
                src={portfolio.avatar_url}
                alt={portfolio.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-5xl font-light">
                {(portfolio?.name || 'D').charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <h1 className="text-3xl font-light tracking-wide">{portfolio?.name || 'Portfolio Owner'}</h1>
          <p className="text-sm text-white/75 mt-1 mb-6">{portfolio?.title || 'Full-Stack Developer'}</p>

          <button
            onClick={onUnlock}
            className="flex items-center gap-2 px-7 py-2.5 bg-white/20 hover:bg-white/30 active:bg-white/15 border border-white/30 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Sign in</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setPhase('lock')}
            className="mt-6 text-xs text-white/60 hover:text-white/90 cursor-pointer"
          >
            Back to lock screen
          </button>
        </div>
      )}
    </div>
  );
}
