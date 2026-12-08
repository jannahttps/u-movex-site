'use client';

import { useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';

export default function ApartmentVideo({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl border border-white/25 bg-slate-950 shadow-2xl">
      <div className="h-full [&>img]:h-full [&>img]:rounded-none">{children}</div>
      {playing ? (
        <video src="/videos/video1.mp4" controls autoPlay playsInline muted
          aria-label="UMOVEX moving crew at work"
          className="absolute inset-0 h-full w-full bg-black object-contain" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play moving video"
          className="absolute inset-0 grid cursor-pointer place-items-end justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent pb-6 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white">
          <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-lg">
            <Play size={16} fill="currentColor" aria-hidden="true" /> Watch video
          </span>
        </button>
      )}
    </div>
  );
}
