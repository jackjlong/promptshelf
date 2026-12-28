import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent } from 'react';
import { groupResources, INITIALLY_OPEN, SHELF, type GroupName } from './collections';
import { FeaturedArt } from './FeaturedArt';
import { copyText, selectText, useEdits, useFavorites, useToast } from './hooks';
import { optionId, Palette } from './Palette';
import { ChevronIcon, CloseIcon, Detail, Highlight, IndexIcon, PrimaryAction, SearchIcon, ShelfIcon, StarButton, StarIcon, Toast, type Actions } from './parts';
import { fillText, hasMissing, searchText, type Resource } from './resource';
import { currentOf, moveFrom, titleMatchesFirst, wordsOf } from './search';

type View = 'shelf' | 'index';
const VIEW = 'promptshelf-view';
const quiet = { preventScroll: true };
const rowId = (id: string) => `row-${id}`;

/** A copy of `set` with `name` present or absent, or `set` itself if nothing changes. */
function withName(set: ReadonlySet<GroupName>, name: GroupName, present: boolean) {
  if (set.has(name) === present) return set;
  const next = new Set(set);
  if (present) next.add(name);
  else next.delete(name);
  return next;
}

// Layout effects cannot run while the page is prerendered.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function Library({ resources }: { resources: Resource[] }) {
  const [view, setView] = useState<View>('shelf');
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [only, setOnly] = useState(false);
  const [expanded, setExpanded] = useState<ReadonlySet<GroupName>>(() => new Set(INITIALLY_OPEN));
  const [collapsed, setCollapsed] = useState<ReadonlySet<GroupName>>(new Set()); // Closed within the current results only.
  const [shown, setShown] = useState<Resource | null>(null); // Stays set while the drawer slides out.
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [selected, setSelected] = useState<string | null>(null); // Shared by the inline results and the palette.
  const [announce, setAnnounce] = useState(true); // Off once the palette opens or closes, until the results change again.
  const [mac, setMac] = useState(true);
  const { valuesOf, setValues } = useEdits(resources);
  const { favorites, toggle } = useFavorites();
  const { toast, say } = useToast();

  const app = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const main = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const paletteInput = useRef<HTMLInputElement>(null);
  const paletteBox = useRef<HTMLDivElement>(null);
  const onlyButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<string | null>(null); // The resource to focus after the drawer closes, or '' for the search field.
  const beforePalette = useRef<HTMLElement | null>(null);
  const firstInPalette = useRef<string | undefined>(undefined); // The palette's selection as it opened.
  const selectOnOpen = useRef(false);
  const refocusStar = useRef(false);
  const jumpTo = useRef<GroupName | null>(null);

  const index = useMemo(() => new Map(resources.map((r) => [r.id, searchText(r)])), [resources]);
  const saved = favorites.filter((id) => index.has(id));
  const words = wordsOf(query);
  const searching = words.length > 0;
  const filtering = only || searching;
  const list = resources.filter((r) => (!only || saved.includes(r.id)) && words.every((w) => index.get(r.id)!.includes(w)));
  const groups = titleMatchesFirst(groupResources(list), words);
  const results = groups.flatMap((g) => g.items);

  useEffect(() => {
    try {
      if (localStorage.getItem(VIEW) === 'index') setView('index');
    } catch {
      // Storage is unavailable; start on Shelf.
    }
    setMac(/Mac|iP(hone|ad|od)/.test(navigator.platform));
    if (input.current?.value) setQuery(input.current.value);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Everything behind the drawer or the palette is inert while it is open. The drawer can open over the palette.
  useBrowserLayoutEffect(() => {
    header.current!.inert = main.current!.inert = open || palette;
    paletteBox.current!.inert = open;
    document.documentElement.classList.toggle('locked', open || palette);
    return () => document.documentElement.classList.remove('locked');
  }, [open, palette]);

  useBrowserLayoutEffect(() => {
    if (open) {
      sheet.current!.focus(quiet);
      if (selectOnOpen.current) selectText(sheet.current);
      selectOnOpen.current = false;
    } else if (opener.current !== null) {
      const target = opener.current && main.current!.querySelector<HTMLElement>(`[data-open="${CSS.escape(opener.current)}"]`);
      (paletteInput.current ?? (target || input.current))?.focus(quiet);
      opener.current = null;
    }
  }, [open]);

  useBrowserLayoutEffect(() => {
    const chosen = currentOf(results, selected)?.id;
    if (palette) {
      firstInPalette.current = chosen;
      paletteInput.current!.focus(quiet);
    } else if (beforePalette.current) {
      let target: HTMLElement | null = beforePalette.current;
      beforePalette.current = null;
      // Focusing a row selects it, so a row must hand over to the selection made in the palette.
      if (target.closest('.row') && (chosen !== firstInPalette.current || !target.isConnected)) {
        target = chosen ? document.getElementById(rowId(chosen)) : null;
      }
      target?.focus(quiet);
      // The target may be gone, or hidden in a closed group.
      if (!target || document.activeElement !== target) input.current?.focus(quiet);
      else if (target !== input.current) target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [palette]);

  // Removing a favorite from the favorites list also removes the focused button.
  useBrowserLayoutEffect(() => {
    if (!refocusStar.current) return;
    refocusStar.current = false;
    (main.current!.querySelector<HTMLElement>('details[open] .star') ?? onlyButton.current)?.focus(quiet);
  }, [favorites]);

  // "View all" lands on its group. scroll-padding-top keeps the heading clear of the sticky header.
  useBrowserLayoutEffect(() => {
    if (!jumpTo.current) return;
    const summary = main.current!.querySelector<HTMLElement>(`[data-group="${CSS.escape(jumpTo.current)}"] > summary`);
    jumpTo.current = null;
    summary?.scrollIntoView({ block: 'start', behavior: 'instant' });
    summary?.focus(quiet);
  }, [view]);

  const top = () => scrollTo({ top: 0, behavior: 'instant' });
  const show = (resource: Resource, fromSearch = false) => {
    opener.current = fromSearch ? '' : resource.id;
    setSelected(resource.id);
    setShown(resource);
    setOpen(true);
  };
  // Results always start open. The groups chosen while browsing are kept apart and return afterwards.
  const search = (value: string) => {
    setQuery(value);
    setSelected(null);
    setAnnounce(true);
    setCollapsed(new Set());
    top();
  };
  const filterFavorites = (value: boolean) => {
    setOnly(value);
    setSelected(null);
    setAnnounce(true);
    setCollapsed(new Set());
    top();
  };
  const isOpen = (name: GroupName) => (filtering ? !collapsed.has(name) : expanded.has(name));
  const setGroup = (name: GroupName, open: boolean) => {
    if (filtering) setCollapsed((set) => withName(set, name, !open));
    else setExpanded((set) => withName(set, name, open));
  };

  // The palette lists every result. Inline, rows in closed groups are skipped, and there is nothing to select while browsing.
  const choices = palette ? results : searching ? groups.filter((g) => isOpen(g.name)).flatMap((g) => g.items) : [];
  const current = currentOf(choices, selected);
  const openPalette = () => {
    const from = document.activeElement as HTMLElement | null;
    beforePalette.current = from && main.current!.contains(from) ? from : input.current;
    setAnnounce(false);
    setPalette(true);
  };
  const closePalette = () => {
    setAnnounce(false);
    setPalette(false);
  };
  const onSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!current || e.nativeEvent.isComposing || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      show(current, true);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const { id } = moveFrom(choices, selected, e.key === 'ArrowDown' ? 1 : -1)!;
      setSelected(id);
      // Both lists follow, so the selection is in view after switching between them.
      for (const target of [rowId(id), optionId(id)]) document.getElementById(target)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  };

  const changeView = (next: View) => {
    try {
      localStorage.setItem(VIEW, next);
    } catch {
      // The choice lasts until reload.
    }
    if (next === view) return;
    setView(next);
    top();
    main.current?.animate?.(
      matchMedia('(prefers-reduced-motion: reduce)').matches ? [] : [{ opacity: 0, transform: 'translateY(6px)' }, {}],
      { duration: 350, easing: 'ease-out' },
    );
  };

  const viewAll = (name: GroupName) => {
    search('');
    filterFavorites(false);
    setExpanded((set) => withName(set, name, true));
    jumpTo.current = name;
    changeView('index');
  };

  const actions: Actions = {
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: (id) => {
      refocusStar.current = only && !open;
      toggle(id);
    },
    copy: async (resource) => {
      const current = valuesOf(resource.id);
      const ok = await copyText(fillText(resource, current), open ? sheet.current! : app.current!);
      if (ok) say(hasMissing(resource, current) ? 'Copied. Fill in the [brackets].' : 'Copied');
      else {
        if (open) selectText(sheet.current);
        else {
          selectOnOpen.current = true;
          show(resource);
        }
        say('Text selected. Copy it from here.');
      }
      return ok;
    },
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      const target = e.target as HTMLElement;
      if (e.key === 'Escape') {
        if (open) {
          e.preventDefault();
          setOpen(false);
        } else if (palette) {
          e.preventDefault();
          closePalette();
        } else if (query) {
          e.preventDefault();
          search('');
          input.current?.focus(quiet);
        }
      } else if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && !open) {
        e.preventDefault();
        if (palette) closePalette();
        else openPalette();
      } else if (e.key === '/' && !open && !e.metaKey && !e.ctrlKey && !target.matches?.('input')) {
        e.preventDefault();
        (paletteInput.current ?? input.current)?.focus(quiet);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, palette, query]);

  const moveRow = (e: ReactKeyboardEvent<HTMLElement>) => {
    if ((e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || !(e.target as HTMLElement).matches('.row .open')) return;
    e.preventDefault();
    const rows = [...e.currentTarget.querySelectorAll<HTMLElement>('details[open] .row .open')];
    rows[rows.indexOf(e.target as HTMLElement) + (e.key === 'ArrowDown' ? 1 : -1)]?.focus();
  };

  // Titles are real links, so opening in a new tab and browsing without JavaScript both work.
  const openProps = (r: Resource) => ({
    className: 'open',
    href: r.href,
    'data-open': r.id,
    'aria-haspopup': 'dialog' as const,
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(r);
    },
  });
  const cardActions = (r: Resource) => (
    <div className="acts">
      <PrimaryAction resource={r} actions={actions} />
      <StarButton resource={r} actions={actions} />
    </div>
  );

  const featured = resources.filter((r) => r.featured);
  const sections = SHELF.map(({ group, ids }) => ({
    group,
    picks: ids.flatMap((id) => resources.find((r) => r.id === id) ?? []),
  })).filter((s) => s.picks.length > 0);
  const term = query.trim();
  const status = announce && searching ? `${list.length} ${list.length === 1 ? 'result' : 'results'}` : '';
  const empty = {
    title: term ? `No matches for “${term}”` : only ? 'No favorites yet' : 'No prompts yet',
    hint: term ? (only ? 'You are searching favorites only.' : 'Try a shorter word, such as “test”.') : only ? 'Select the star on a prompt to keep it here.' : 'Published prompts will appear here.',
  };

  return (
    <div className={`app${ready ? '' : ' boot'}${open ? ' on' : ''}`} data-v={view} ref={app}>
      <header ref={header}>
        <h1 className="brand">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width={30} height={30} />
          PromptShelf
        </h1>
        <div className="search">
          <SearchIcon />
          <input ref={input} type="search" placeholder="Search the library" aria-label="Search the library" aria-controls="library" aria-activedescendant={!palette && current ? rowId(current.id) : undefined} autoComplete="off" spellCheck={false} value={query} onChange={(e) => search(e.target.value)} onKeyDown={onSearchKey} />
          <button type="button" className="hint" aria-label={`${mac ? '⌘K' : 'Ctrl K'}, open search palette`} aria-haspopup="dialog" title="Open search palette" onClick={openPalette}><kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd></button>
        </div>
        <div className="switch" role="group" aria-label="View">
          <i />
          <button type="button" aria-pressed={view === 'shelf'} aria-label="Shelf" title="Shelf" onClick={() => changeView('shelf')}><ShelfIcon /><span>Shelf</span></button>
          <button type="button" aria-pressed={view === 'index'} aria-label="Index" title="Index" onClick={() => changeView('index')}><IndexIcon /><span>Index</span></button>
        </div>
        <button type="button" ref={onlyButton} className="btn only" aria-pressed={only} aria-label={`Show favorites only, ${saved.length} saved`} title="Show favorites only" onClick={() => filterFavorites(!only)}>
          <StarIcon /><span>{saved.length}</span>
        </button>
      </header>

      <main className="view" id="library" ref={main} onKeyDown={moveRow}>
        {list.length === 0 ? (
          <div className="empty">
            <h2>{empty.title}</h2>
            <p className="d">{empty.hint}</p>
            {(term || only) && (
              <button type="button" className="btn main" onClick={() => { search(''); filterFavorites(false); input.current?.focus(quiet); }}>Show all prompts</button>
            )}
          </div>
        ) : view === 'shelf' && !filtering ? (
          <div className="shelf">
            {featured.length > 0 && (
              <>
                <h2>Featured</h2>
                <div className="pair">
                  {featured.map((r) => (
                    <article className={`card feat ${r.featured === 'review' ? 'a' : 'b'}`} key={r.id}>
                      <div className="art"><FeaturedArt name={r.featured!} /></div>
                      <div className="body">
                        <h3><a {...openProps(r)}>{r.title}</a></h3>
                        <p className="d">{r.description}</p>
                        {cardActions(r)}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
            {sections.map(({ group, picks }) => (
              <section key={group}>
                <div className="head">
                  <h2>{group}</h2>
                  <button type="button" aria-label={`View all ${group}`} onClick={() => viewAll(group)}>View all <span aria-hidden="true">→</span></button>
                </div>
                <div className="rest">
                  {picks.map((r) => (
                    <article className="card" key={r.id}>
                      <h3><a {...openProps(r)}>{r.title}</a></h3>
                      <p className="d">{r.description}</p>
                      {cardActions(r)}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="groups">
            {groups.map(({ name, items }) => (
              <details key={name} data-group={name} open={isOpen(name)}>
                <summary onClick={(e) => { e.preventDefault(); setGroup(name, !isOpen(name)); }}><ChevronIcon /><h2>{name}</h2><small>{items.length}</small></summary>
                <div className="rows">
                  {items.map((r) => (
                    <div className="item" key={r.id}>
                      <div className={`row${searching && r.id === current?.id ? ' current' : ''}`}>
                        <a {...openProps(r)} id={rowId(r.id)} onFocus={() => setSelected(r.id)}><ChevronIcon /><b><Highlight text={r.title} words={words} /></b><span className="sum"><Highlight text={r.description} words={words} /></span></a>
                        <PrimaryAction resource={r} actions={actions} />
                        <StarButton resource={r} actions={actions} />
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        )}
      </main>

      <p className="sr" role="status">{palette ? '' : status}</p>
      {palette && <div className="scrim show" onClick={closePalette} />}
      {/* Pressing the mouse outside the input must not take focus from it. */}
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search palette" hidden={!palette} ref={paletteBox} onMouseDown={(e) => { if (e.target !== paletteInput.current) e.preventDefault(); }}>
        {palette && (
          <Palette input={paletteInput} label={only ? 'Search favorites' : 'Search the library'} query={query} words={words} results={results} current={current} empty={empty} status={status}
            onQuery={search} onKeyDown={onSearchKey} onSelect={(r) => setSelected(r.id)} onOpen={(r) => show(r, true)} onClose={closePalette} />
        )}
      </div>
      <div className="scrim" onClick={() => setOpen(false)} />
      <section className="sheet" role="dialog" aria-modal="true" aria-label={shown?.title ?? 'Preview'} tabIndex={-1} ref={sheet}>
        {shown && (
          <>
            <Detail key={shown.id} resource={shown} values={valuesOf(shown.id)} onValues={(v) => setValues(shown.id, v)} actions={actions} say={say}>
              <a className="btn" href={shown.href} aria-label={`Open the page for ${shown.title}`}>Open page</a>
            </Detail>
            <button type="button" className="x" aria-label="Close preview" onClick={() => setOpen(false)}><CloseIcon /></button>
          </>
        )}
      </section>
      <Toast toast={toast} />
    </div>
  );
}
