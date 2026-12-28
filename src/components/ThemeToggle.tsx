'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

// Ainda ausente nos tipos do TypeScript 5.1
type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

const THEME_STORAGE_KEY = 'portfolio-theme';

/**
 * Validação segura de tema a partir do localStorage sem type cast cego.
 * Retorna null se não houver preferência válida ou se o storage estiver bloqueado.
 */
function getStoredTheme(): Theme | null {
  try {
    if (typeof window === 'undefined') return null;
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    if (value === 'light' || value === 'dark') {
      return value;
    }
    return null;
  } catch {
    // Storage inacessível (ex: navegação privada ou bloqueio de cookies)
    return null;
  }
}

/**
 * Gravação protegida do tema no localStorage.
 */
function setStoredTheme(theme: Theme): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Falha silenciosa se storage estiver indisponível
  }
}

/**
 * Aplica a classe 'dark' no elemento raiz html.
 */
function applyThemeToDocument(theme: Theme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    // A barra do navegador no celular acompanha o tema escolhido
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff'));
  }
}

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredTheme();

    if (stored) {
      // Preferência explícita definida pelo usuário: não precisa de listener do SO
      setTheme(stored);
      applyThemeToDocument(stored);
      setMounted(true);
    } else {
      // Sem preferência salva: seguir preferência do sistema operacional
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const initialTheme: Theme = mediaQuery.matches ? 'dark' : 'light';
      setTheme(initialTheme);
      applyThemeToDocument(initialTheme);
      setMounted(true);

      const handleSystemThemeChange = (e: MediaQueryListEvent) => {
        // Apenas atualiza se o usuário ainda não tiver definido uma escolha explícita
        if (!getStoredTheme()) {
          const newTheme: Theme = e.matches ? 'dark' : 'light';
          setTheme(newTheme);
          applyThemeToDocument(newTheme);
        }
      };

      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleSystemThemeChange);
      } else {
        // Fallback para navegadores legados
        mediaQuery.addListener(handleSystemThemeChange);
      }

      return () => {
        if (typeof mediaQuery.removeEventListener === 'function') {
          mediaQuery.removeEventListener('change', handleSystemThemeChange);
        } else {
          mediaQuery.removeListener(handleSystemThemeChange);
        }
      };
    }
  }, []);

  // Sincronização entre abas abertas simultaneamente
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
        applyThemeToDocument(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    const applyTheme = () => {
      flushSync(() => setTheme(nextTheme));
      applyThemeToDocument(nextTheme);
    };
    setStoredTheme(nextTheme);

    const doc = document as DocumentWithViewTransition;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc.startViewTransition || reducedMotion) {
      applyTheme();
      return;
    }

    // O novo tema se abre em círculo a partir do centro do botão
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    doc
      .startViewTransition(applyTheme)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => {
        // Transição ignorada pelo navegador: o tema já foi aplicado
      });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? `Mudar para tema ${theme === 'dark' ? 'claro' : 'escuro'}` : 'Alternar tema'}
      className="theme-icon grid h-11 w-11 place-items-center rounded-full bg-ink text-page transition-transform duration-500 ease-fluid hover:rotate-[20deg] active:scale-90"
    >
      <svg className="sun h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3" />
      </svg>
      <svg className="moon h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.35 15.35A9 9 0 0 1 8.65 3.65 9 9 0 1 0 20.35 15.35z" />
      </svg>
    </button>
  );
};
