'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;

/**
 * Rolagem com inércia e reações ao mouse em toda a página:
 * [data-magnetic] é atraído pelo cursor, [data-tilt] inclina em 3D
 * e [data-cursor="texto"] transforma o cursor em um rótulo.
 */
export const PointerEffects = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return () => lenis.destroy();
    }

    const label = cursor.querySelector('span');
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let active: HTMLElement | null = null;
    let frame = 0;

    const follow = () => {
      current.x = lerp(current.x, target.x, 0.18);
      current.y = lerp(current.y, target.y, 0.18);
      cursor.style.translate = `${current.x}px ${current.y}px`;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.2;
      frame = moving ? requestAnimationFrame(follow) : 0;
    };

    const release = () => {
      if (!active) return;
      ['--mx', '--my', '--rx', '--ry'].forEach((name) => active?.style.removeProperty(name));
      active = null;
    };

    const updateLabel = (element: Element | null) => {
      const text = element?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      cursor.dataset.label = String(Boolean(text));
      if (label && text) label.textContent = text;
    };

    // Ao rolar, o que está sob o cursor muda sem que o mouse se mova
    lenis.on('scroll', () => {
      if (cursor.dataset.on === 'true') updateLabel(document.elementFromPoint(target.x, target.y));
    });

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (cursor.dataset.on !== 'true') {
        current.x = target.x;
        current.y = target.y;
        cursor.dataset.on = 'true';
      }
      if (!frame) frame = requestAnimationFrame(follow);

      const element = e.target instanceof Element ? e.target : null;
      updateLabel(element);

      const next = element?.closest<HTMLElement>('[data-magnetic], [data-tilt]') ?? null;
      if (next !== active) release();
      if (!next) return;
      active = next;
      const rect = next.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if ('tilt' in next.dataset) {
        next.style.setProperty('--rx', `${(-y * 16).toFixed(2)}deg`);
        next.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`);
        next.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
        next.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
      } else {
        next.style.setProperty('--mx', `${(x * 18).toFixed(1)}px`);
        next.style.setProperty('--my', `${(y * 14).toFixed(1)}px`);
      }
    };
    const handleLeave = () => {
      cursor.dataset.on = 'false';
      release();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      lenis.destroy();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor" aria-hidden="true">
      <span />
    </div>
  );
};
