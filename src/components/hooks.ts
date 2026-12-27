import { useCallback, useEffect, useRef, useState } from 'react';

const FAVORITES = 'promptshelf-favs';

function readFavorites(): string[] | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(FAVORITES) ?? 'null');
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : null;
  } catch {
    return null;
  }
}

/**
 * Favorites by resource id, shared by every page and tab. Ids that are not
 * currently published are kept, so a favorite returns if its resource does.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const latest = useRef(favorites);

  const apply = useCallback((next: string[]) => {
    latest.current = next;
    setFavorites(next);
  }, []);

  useEffect(() => {
    const load = () => apply(readFavorites() ?? latest.current);
    const onStorage = (e: StorageEvent) => {
      if (e.key === FAVORITES || e.key === null) apply(readFavorites() ?? []);
    };
    load();
    addEventListener('storage', onStorage);
    addEventListener('pageshow', load); // Returning with the Back button can restore an old page.
    return () => {
      removeEventListener('storage', onStorage);
      removeEventListener('pageshow', load);
    };
  }, [apply]);

  const toggle = useCallback(
    (id: string) => {
      const current = readFavorites() ?? latest.current;
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      try {
        localStorage.setItem(FAVORITES, JSON.stringify(next));
      } catch {
        // Storage is unavailable; the favorite lasts until reload.
      }
      apply(next);
    },
    [apply],
  );

  return { favorites, toggle };
}

export function useToast() {
  const [toast, setToast] = useState({ message: '', visible: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const say = useCallback((message: string) => {
    setToast({ message, visible: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2400);
  }, []);
  return { toast, say };
}

/** Copy text, falling back to the older command. `host` must not be inert. */
export async function copyText(text: string, host: HTMLElement): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const focused = document.activeElement as HTMLElement | null;
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    host.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      // Reported to the caller as a failed copy.
    }
    area.remove();
    focused?.focus({ preventScroll: true });
    return ok;
  }
}

export function selectText(host: HTMLElement | null) {
  const text = host?.querySelector('.txt');
  if (text) getSelection()?.selectAllChildren(text);
}
