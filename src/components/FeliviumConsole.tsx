'use client';

import { useState } from 'react';
import Image from 'next/image';
import apps from '@/assets/felivium-apps.png';
import music from '@/assets/felivium-musica.png';
import settings from '@/assets/felivium-settings.png';

const SCREENS = [
  { image: apps, name: 'Apps' },
  { image: music, name: 'Música' },
  { image: settings, name: 'Configurações' },
];

/** Console desenhado em CSS: o direcional e o botão A trocam as telas do Felivium OS. */
export const FeliviumConsole = () => {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((i) => (i + step + SCREENS.length) % SCREENS.length);

  return (
    <div className="console">
      <div className="console-screen">
        {SCREENS.map((screen, i) => (
          <Image
            key={screen.name}
            src={screen.image}
            alt={`Felivium OS, tela ${screen.name}`}
            aria-hidden={i !== index}
            data-on={i === index}
            sizes="(max-width: 1023px) 90vw, 440px"
          />
        ))}
      </div>
      <div className="console-pad">
        <button type="button" onClick={() => move(-1)} aria-label="Tela anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 7 12l8 7z" /></svg>
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Próxima tela">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 8 7-8 7z" /></svg>
        </button>
      </div>
      <div className="console-keys">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <button type="button" onClick={() => move(1)} aria-label="Botão A: próxima tela">
          A
        </button>
      </div>
      <p className="sr-only" role="status">
        {SCREENS[index].name}
      </p>
    </div>
  );
};
