import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react';
import { groupOf } from './collections';
import { Highlight, SearchIcon } from './parts';
import type { Resource } from './resource';

interface PaletteProps {
  input: RefObject<HTMLInputElement | null>;
  label: string;
  query: string;
  words: readonly string[];
  results: readonly Resource[];
  current?: Resource;
  empty: { title: string; hint: string };
  status: string;
  onQuery: (query: string) => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
  onSelect: (resource: Resource) => void;
  onOpen: (resource: Resource) => void;
  onClose: () => void;
}

export const optionId = (id: string) => `option-${id}`;

/** A second view of the library's search. All state lives in Library, so the inline results always agree. */
export function Palette({ input, label, query, words, results, current, empty, status, onQuery, onKeyDown, onSelect, onOpen, onClose }: PaletteProps) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current!.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
  }, []);
  return (
    <>
      <div className="search">
        <SearchIcon />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label={label}
          aria-expanded={results.length > 0}
          aria-controls="palette-results"
          aria-autocomplete="list"
          aria-activedescendant={current && optionId(current.id)}
          placeholder={label}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      {/* Announced from here because the rest of the page is hidden from screen readers while the dialog is open. */}
      <p className="sr" role="status">{status}</p>
      {/* A scrolling list is a Tab stop in some browsers unless it opts out. */}
      <div className="options" id="palette-results" role="listbox" aria-label="Results" tabIndex={-1} hidden={results.length === 0} ref={list}>
        {results.map((r) => (
          <div
            className="option"
            role="option"
            id={optionId(r.id)}
            key={r.id}
            aria-selected={r === current}
            onPointerMove={() => r !== current && onSelect(r)}
            onClick={() => onOpen(r)}
          >
            <div>
              <b><Highlight text={r.title} words={words} /></b>
              <span className="sum"><Highlight text={r.description} words={words} /></span>
            </div>
            <small>{groupOf(r.category)}</small>
          </div>
        ))}
      </div>
      {results.length === 0 && (
        <div className="empty">
          <h2>{empty.title}</h2>
          <p className="d">{empty.hint}</p>
        </div>
      )}
      <div className="foot">
        <span><kbd>↑↓</kbd> Move</span>
        <span><kbd>↵</kbd> Preview</span>
        <button type="button" onClick={onClose}><kbd>esc</kbd> Back to list</button>
      </div>
    </>
  );
}
