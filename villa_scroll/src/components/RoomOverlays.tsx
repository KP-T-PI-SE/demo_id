'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ROOM_CHAPTERS, RoomChapter } from '@/data/rooms';

interface RoomOverlaysProps {
  progress: number;
}

export const RoomOverlays: React.FC<RoomOverlaysProps> = ({ progress }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Animate each overlay card based on ScrollTrigger progress
  useEffect(() => {
    ROOM_CHAPTERS.forEach((room, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      const [start, end] = room.range;
      const isVisible = progress >= start && progress <= end;

      gsap.to(el, {
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 18,
        filter: isVisible ? 'blur(0px)' : 'blur(6px)',
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
  }, [progress]);

  // Subtle mouse parallax on glassmorphism cards
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 10;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      cardRefs.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          x: nx,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: false,
        });
        el.style.setProperty('--parallax-y', `${ny}px`);
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const getPositionClasses = (pos: RoomChapter['position']) => {
    if (pos === 'left') return 'left-6 md:left-12 bottom-12 md:bottom-16';
    if (pos === 'right') return 'right-6 md:right-20 bottom-12 md:bottom-16';
    return 'left-1/2 -translate-x-1/2 bottom-10 md:bottom-14';
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      {ROOM_CHAPTERS.map((room, idx) => (
        <div
          key={room.id}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          style={{ opacity: 0 }}
          className={`absolute max-w-xs md:max-w-sm p-5 md:p-6 rounded-2xl bg-neutral-950/45 backdrop-blur-xl border border-white/15 text-white shadow-2xl ${getPositionClasses(
            room.position
          )}`}
        >
          <p className="text-[0.68rem] uppercase tracking-[0.2em] text-amber-200/90 mb-1.5">
            {room.label}
          </p>
          <h2 className="text-xl md:text-2xl font-light tracking-tight text-white">
            {room.title}
          </h2>
          <p className="mt-2 text-xs md:text-sm text-white/75 leading-relaxed">
            {room.description}
          </p>
        </div>
      ))}
    </div>
  );
};
