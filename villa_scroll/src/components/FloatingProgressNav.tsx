'use client';

import React from 'react';
import { ROOM_CHAPTERS } from '@/data/rooms';

interface FloatingProgressNavProps {
  progress: number;
  onSelectRoom: (index: number) => void;
}

export const FloatingProgressNav: React.FC<FloatingProgressNavProps> = ({
  progress,
  onSelectRoom,
}) => {
  return (
    <aside
      aria-label="Room progress navigation"
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-3"
    >
      {ROOM_CHAPTERS.map((room, idx) => {
        const [start, end] = room.range;
        const isActive = progress >= start && progress <= end;
        return (
          <button
            key={room.id}
            type="button"
            onClick={() => onSelectRoom(idx)}
            aria-label={`Jump to ${room.title}`}
            aria-current={isActive ? 'step' : undefined}
            className="group flex items-center gap-2.5 py-1 focus:outline-none cursor-pointer"
          >
            <span
              className={`hidden md:inline-block text-[0.65rem] uppercase tracking-[0.18em] transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-white'
                  : 'opacity-0 group-hover:opacity-80 text-white/70'
              }`}
            >
              {room.label.split('·')[1]?.trim() || room.title}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-2.5 h-2.5 bg-amber-200 shadow-[0_0_10px_rgba(253,230,138,0.8)]'
                  : 'w-1.5 h-1.5 bg-white/40 group-hover:bg-white/80'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};
