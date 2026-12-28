'use client';

import { useEffect, useRef } from 'react';

const NAME = 'Felipe França';

/** Nome de ponta a ponta: as letras perto do cursor engordam e as outras cedem espaço. */
export const ElasticName = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const line = box?.firstElementChild;
    if (!box || !(line instanceof HTMLElement)) return;
    const letters = Array.from(line.children) as HTMLElement[];
    const levels = letters.map(() => 0.5);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointerX: number | null = null;
    let frame = 0;

    // As larguras mudam a cada quadro; a escala mantém a linha exata na página
    const fit = () => {
      const { paddingLeft, paddingRight } = getComputedStyle(box);
      const available = box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
      line.style.transform = `scaleX(${available / line.offsetWidth})`;
    };

    const loop = (now: number) => {
      const rects = pointerX === null ? null : letters.map((letter) => letter.getBoundingClientRect());
      letters.forEach((letter, i) => {
        // Sem cursor (celular), uma onda percorre o nome
        let goal = 0.5 + 0.5 * Math.sin(now / 900 - i * 0.55);
        if (rects && pointerX !== null) {
          const distance = Math.abs(pointerX - (rects[i].left + rects[i].width / 2)) / box.clientWidth;
          goal = Math.max(0, 1 - distance * 3.2);
        }
        levels[i] += (goal - levels[i]) * 0.1;
        letter.style.fontStretch = `${(62 + levels[i] * 63).toFixed(1)}%`;
        letter.style.fontWeight = String(Math.round(300 + levels[i] * 600));
      });
      fit();
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(fit);
    resize.observe(box);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(box);

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') pointerX = e.clientX;
    };
    const handleLeave = () => {
      pointerX = null;
    };
    box.addEventListener('pointermove', handleMove);
    box.addEventListener('pointerleave', handleLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      box.removeEventListener('pointermove', handleMove);
      box.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div ref={ref} className="elastic-name container-page" aria-hidden="true">
      <div>
        {NAME.split('').map((letter, i) => (
          <span key={i}>{letter === ' ' ? '\u00a0' : letter}</span>
        ))}
      </div>
    </div>
  );
};
