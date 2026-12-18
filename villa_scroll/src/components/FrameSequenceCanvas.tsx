'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface FrameSequenceCanvasProps {
  /** Total number of frames in /public/frames/ */
  totalFrames: number;
  /** Controlled 0-based frame index driven by ScrollTrigger */
  currentFrame: number;
  /** Number of initial frames to preload before hiding the preloader (default: 150) */
  initialPreloadCount?: number;
  /** Path prefix served from public/ (default: '/frames/frame_') */
  framePathPrefix?: string;
  /** Image file extension (default: 'jpg') */
  frameExtension?: string;
  /** Zero-padding length for frame numbers (default: 4 -> 0001) */
  padLength?: number;
  className?: string;
  onInitialLoadComplete?: () => void;
}

function getFrameUrl(
  index: number,
  prefix: string,
  padLength: number,
  ext: string
): string {
  const num = String(index + 1).padStart(padLength, '0');
  return `${prefix}${num}.${ext}`;
}

export const FrameSequenceCanvas: React.FC<FrameSequenceCanvasProps> = ({
  totalFrames,
  currentFrame,
  initialPreloadCount = 150,
  framePathPrefix = '/frames/frame_',
  frameExtension = 'jpg',
  padLength = 4,
  className = '',
  onInitialLoadComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafRef = useRef<number>(0);

  const onInitialLoadCompleteRef = useRef(onInitialLoadComplete);
  useEffect(() => {
    onInitialLoadCompleteRef.current = onInitialLoadComplete;
  }, [onInitialLoadComplete]);

  const [preloadPercent, setPreloadPercent] = useState(() =>
    totalFrames <= 0 ? 100 : 0
  );
  const [isReady, setIsReady] = useState(() => totalFrames <= 0);

  const targetInitial = Math.min(initialPreloadCount, totalFrames);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));
      const img = imagesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const scale = Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (targetW - drawW) / 2;
      const offsetY = (targetH - drawH) / 2;

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnFrameRef.current = clamped;
    },
    [totalFrames]
  );

  // Preload initial 150 frames, then cache remaining frames in the background
  useEffect(() => {
    if (totalFrames <= 0) {
      onInitialLoadCompleteRef.current?.();
      return;
    }

    let cancelled = false;
    imagesRef.current = new Array(totalFrames).fill(null);

    const loadFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) imagesRef.current[index] = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(index, framePathPrefix, padLength, frameExtension);
      });

    const loadInitialAndBackground = async () => {
      let loadedInitial = 0;
      const concurrency = 8;
      let cursor = 0;

      const worker = async () => {
        while (cursor < targetInitial && !cancelled) {
          const idx = cursor++;
          await loadFrame(idx);
          loadedInitial++;
          if (!cancelled) {
            setPreloadPercent(Math.round((loadedInitial / targetInitial) * 100));
          }
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(concurrency, targetInitial) }, () => worker())
      );

      if (cancelled) return;
      setIsReady(true);
      onInitialLoadCompleteRef.current?.();

      // Background fetch for remaining frames without blocking UI
      let bgCursor = targetInitial;
      const bgWorker = async () => {
        while (bgCursor < totalFrames && !cancelled) {
          const idx = bgCursor++;
          await loadFrame(idx);
        }
      };

      const remaining = totalFrames - targetInitial;
      if (remaining > 0) {
        await Promise.all(
          Array.from({ length: Math.min(4, remaining) }, () => bgWorker())
        );
      }
    };

    loadInitialAndBackground();

    return () => {
      cancelled = true;
    };
  }, [totalFrames, targetInitial, framePathPrefix, padLength, frameExtension]);

  // Redraw ONLY when the calculated frame changes (no autoplay, no independent loop)
  useEffect(() => {
    if (!isReady) return;
    const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(currentFrame)));
    if (clamped === lastDrawnFrameRef.current) return;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(clamped);
    });

    return () => cancelAnimationFrame(rafRef.current);
  }, [isReady, currentFrame, totalFrames, drawFrame]);

  // Redraw current frozen frame on resize
  useEffect(() => {
    if (!isReady) return;
    const onResize = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(currentFrame);
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isReady, currentFrame, drawFrame]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-neutral-950 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />

      {!isReady && (
        <div
          role="status"
          aria-live="polite"
          aria-label={`Loading frames: ${preloadPercent}%`}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-neutral-950 text-neutral-100"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-2">
            Loading sequence
          </span>
          <span className="text-4xl md:text-5xl font-light tabular-nums">
            {preloadPercent}%
          </span>
          <div className="w-48 h-px bg-neutral-800 mt-4 overflow-hidden">
            <div
              className="h-full bg-neutral-100 transition-all duration-150"
              style={{ width: `${preloadPercent}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
