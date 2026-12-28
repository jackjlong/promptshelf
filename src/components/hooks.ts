import { useCallback, useEffect, useRef, useState } from 'react';
import { isEdited, type Resource, type Values } from './resource';

const FAVORITES = 'promptshelf-favs';
const EDITS = 'promptshelf-edits:'; // Followed by the resource id.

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

type Editable = Pick<Resource, 'id' | 'variables'>;

/** Saved edits for one resource, or null if storage cannot be read. */
function readEdits({ id, variables }: Editable): Values | null {
  let saved: string | null;
  try {
    saved = sessionStorage.getItem(EDITS + id);
  } catch {
    return null;
  }
  try {
    const entries = Object.entries(JSON.parse(saved ?? '{}') ?? {});
    return Object.fromEntries(entries.filter((e): e is [string, string] => variables.includes(e[0]) && typeof e[1] === 'string'));
  } catch {
    return {};
  }
}

/** Returns whether storage now matches `values`. */
function writeEdits(id: string, values: Values): boolean {
  try {
    if (isEdited(values)) sessionStorage.setItem(EDITS + id, JSON.stringify(values));
    else sessionStorage.removeItem(EDITS + id);
    return true;
  } catch {
    try {
      sessionStorage.removeItem(EDITS + id); // Better no saved edits than outdated ones.
    } catch {
      // Storage is unavailable.
    }
    return false;
  }
}

const isReload = () =>
  (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'reload';

/**
 * Placeholder edits by resource id. They follow the visitor between pages in
 * this tab, including Back and Forward. Reloading clears the edits of the
 * resources on that page. Without storage, they last until the page is left.
 */
export function useEdits(resources: Editable[]) {
  const [edits, setEdits] = useState<Record<string, Values>>({});
  const latest = useRef(edits);
  const editable = useRef(resources);
  const unsaved = useRef(new Set<string>()); // Edits that storage refused; memory is the only copy.

  const apply = useCallback((next: Record<string, Values>) => {
    latest.current = next;
    setEdits(next);
  }, []);

  useEffect(() => {
    const load = () => {
      const next = { ...latest.current };
      for (const resource of editable.current) {
        const saved = unsaved.current.has(resource.id) ? null : readEdits(resource);
        if (saved) next[resource.id] = saved;
      }
      apply(next);
    };
    // Back and Forward can restore this page as it was, before edits or a reset made elsewhere.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) load();
    };
    if (isReload()) for (const { id } of editable.current) writeEdits(id, {});
    load();
    addEventListener('pageshow', onPageShow);
    return () => removeEventListener('pageshow', onPageShow);
  }, [apply]);

  const valuesOf = (id: string): Values => (Object.hasOwn(edits, id) ? edits[id] : {});
  const setValues = useCallback(
    (id: string, values: Values) => {
      if (writeEdits(id, values)) unsaved.current.delete(id);
      else unsaved.current.add(id);
      apply({ ...latest.current, [id]: values });
    },
    [apply],
  );

  return { valuesOf, setValues };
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
