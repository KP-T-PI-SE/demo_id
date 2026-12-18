'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FrameSequenceCanvas } from '@/components/FrameSequenceCanvas';
import { MinimalHero } from '@/components/MinimalHero';
import { RoomOverlays } from '@/components/RoomOverlays';
import { FloatingProgressNav } from '@/components/FloatingProgressNav';
import { LuxuryCursor } from '@/components/LuxuryCursor';
import { StudioSections } from '@/components/StudioSections';
import { useLenis } from '@/hooks/useLenis';
import { ROOM_CHAPTERS } from '@/data/rooms';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 384; // Match the number of extracted frames in /public/frames/

export default function HomePage() {
  const lenisRef = useLenis();
  const pinSectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    const section = pinSectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=500%',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const nextFrame = Math.floor(p * (TOTAL_FRAMES - 1));
          setCurrentFrame(nextFrame);
        },
      });
    }, section);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSelectRoom = (roomIndex: number) => {
    const room = ROOM_CHAPTERS[roomIndex];
    const st = triggerRef.current;
    const lenis = lenisRef.current;
    if (!room || !st) return;

    const midProgress = (room.range[0] + room.range[1]) / 2;
    const targetY = st.start + (st.end - st.start) * midProgress;

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.4 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <main className="relative bg-neutral-950 text-white min-h-screen selection:bg-amber-200 selection:text-neutral-950">
      <LuxuryCursor />

      <MinimalHero onNavigate={handleSelectRoom} />

      {/* Pinned Apple-Style Scroll-Scrubbed Canvas Section */}
      <section ref={pinSectionRef} className="relative h-screen w-full overflow-hidden">
        <FrameSequenceCanvas
          totalFrames={TOTAL_FRAMES}
          currentFrame={currentFrame}
          initialPreloadCount={150}
          framePathPrefix="/frames/frame_"
          frameExtension="jpg"
          padLength={4}
        />

        {/* Soft Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]"
        />

        {/* Subtle Film Grain Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }}
        />
      </section>

      {progress > 0 && progress < 0.99 && (
        <>
          <RoomOverlays progress={progress} />
          <FloatingProgressNav progress={progress} onSelectRoom={handleSelectRoom} />
        </>
      )}

      <StudioSections />
    </main>
  );
}
