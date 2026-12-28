import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { isEdited, tokenize, valueOf, type Resource, type Token, type Values } from './resource';
import { splitMatches } from './search';

const Svg = ({ className = '', children }: { className?: string; children: ReactNode }) => (
  <svg className={`ic ${className}`} viewBox="0 0 18 18" aria-hidden="true">
    {children}
  </svg>
);

export const SearchIcon = () => <Svg><circle cx="8" cy="8" r="5" /><path d="m12 12 4 4" /></Svg>;
export const ShelfIcon = () => <Svg><rect x="2" y="2" width="6" height="8" rx="2" /><rect x="10" y="2" width="6" height="8" rx="2" /><path d="M2 14h6M10 14h6" /></Svg>;
export const IndexIcon = () => <Svg><path d="M2 4h4M2 9h4M2 14h4" /><rect x="9" y="2" width="7" height="14" rx="2" /></Svg>;
export const StarIcon = () => <Svg className="st"><path d="m9 2 2.1 4.5 4.9.6-3.6 3.4.9 4.9L9 13l-4.3 2.4.9-4.9L2 7.1l4.9-.6z" /></Svg>;
export const ChevronIcon = () => <Svg className="chev"><path d="m7 4.5 4.5 4.5L7 13.5" /></Svg>;
export const CloseIcon = () => <Svg><path d="m4.5 4.5 9 9m0-9-9 9" /></Svg>;
const CopyIcon = () => <Svg><rect x="6" y="6" width="10" height="10" rx="3" /><path d="M12 3.2A2.5 2.5 0 0 0 10 2H4.5A2.5 2.5 0 0 0 2 4.5V10a2.5 2.5 0 0 0 1.2 2" /></Svg>;
const DoneIcon = () => <Svg><path d="m3.5 9.5 3.5 3.5 7.5-8" /></Svg>;
const LinkIcon = () => <Svg><path d="M7 4H5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2M10 2h6v6M16 2 8 10" /></Svg>;

/** Text with the searched words picked out. */
export const Highlight = ({ text, words }: { text: string; words: readonly string[] }) =>
  splitMatches(text, words).map((part, i) => (i % 2 ? <span className="hit" key={i}>{part}</span> : part));

export interface Actions {
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  copy: (resource: Resource) => Promise<boolean>;
}

export function CopyButton({ label, text = 'Copy', main = false, onCopy }: { label: string; text?: string; main?: boolean; onCopy: () => Promise<boolean> }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const click = async () => {
    if (!(await onCopy())) return;
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1800);
  };
  return (
    <button type="button" className={`btn copy${main ? ' main' : ''}`} aria-label={label} onClick={click}>
      {done ? <DoneIcon /> : <CopyIcon />}
      <span>{done ? 'Copied' : text}</span>
    </button>
  );
}

/** Copy for resources we may redistribute; a link out for everything else. */
export function PrimaryAction({ resource, actions, main = false }: { resource: Resource; actions: Actions; main?: boolean }) {
  if (resource.access === 'full')
    return <CopyButton key={resource.id} label={`Copy ${resource.title}`} main={main} onCopy={() => actions.copy(resource)} />;
  // The empty span keeps the star in its usual place if a source is missing.
  if (!resource.source) return <span className="no-source" />;
  return (
    <a
      className={`btn copy${main ? ' main' : ''}`}
      href={resource.source}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit source of ${resource.title} (opens in a new tab)`}
      title="Visit source"
    >
      <LinkIcon />
      <span>Visit</span>
    </a>
  );
}

export function StarButton({ resource, actions }: { resource: Resource; actions: Actions }) {
  return (
    <button
      type="button"
      className="star"
      aria-pressed={actions.isFavorite(resource.id)}
      aria-label={`Favorite ${resource.title}`}
      onClick={() => actions.toggleFavorite(resource.id)}
    >
      <StarIcon />
    </button>
  );
}

/** Between two fields: one line break, then a label ending in a colon, which may be bold. */
const NEXT_ROW = /^[^\n]*\n[^\n]*:\**\s*$/;
const isStacked = (tokens: Token[], i: number) => {
  const between = tokens[i + 1];
  return i + 2 < tokens.length && 'text' in between && NEXT_ROW.test(between.text);
};

/** Return moves to the next field. Shift+Return adds a line, as pasting does. */
function nextField(e: KeyboardEvent<HTMLTextAreaElement>) {
  if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
  e.preventDefault();
  const fields = [...e.currentTarget.closest('.txt')!.querySelectorAll('textarea')];
  fields[fields.indexOf(e.currentTarget) + 1]?.focus();
}

/**
 * A placeholder edited in place. A textarea cannot size itself to its text in
 * every browser, so an invisible copy of the value sets the size and draws the
 * fill. Punctuation follows the copy, which keeps it on the value's last word.
 */
function Field({ variable, value, after, stacked, onChange }: { variable: string; value: string; after: string; stacked: boolean; onChange: (value: string) => void }) {
  const label = `[${variable}]`;
  return (
    <mark className={`ph${value.includes('\n') ? ' lines' : ''}${after ? ' punct' : ''}${stacked ? ' stacked' : ''}`}>
      <textarea
        rows={1}
        value={value}
        placeholder={label}
        aria-label={variable}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={nextField}
        onBlur={() => value && !value.trim() && onChange('')}
      />
      <span className="fill" aria-hidden="true"><span className="size">{value || label}</span></span>
      {after && <span className="after">{after}</span>}
    </mark>
  );
}

interface DetailProps {
  resource: Resource;
  values: Values;
  onValues: (values: Values) => void;
  actions: Actions;
  say: (message: string) => void;
  /** The full page uses a top-level heading and shows every attribute. */
  page?: boolean;
  children?: ReactNode;
}

export function Detail({ resource: r, values, onValues, actions, say, page = false, children }: DetailProps) {
  const text = useRef<HTMLDivElement>(null);
  const Heading = page ? 'h1' : 'h2';
  const reset = () => {
    onValues({});
    text.current?.focus({ preventScroll: true });
    say('Fields reset');
  };
  return (
    <div className="detail">
      <Heading className="title">{r.title}</Heading>
      <p className="d">{r.description}</p>
      {r.access === 'full' ? (
        <div className="txt" ref={text} tabIndex={0} role="region" aria-label="Prompt text">
          {tokenize(r).map((t, i, tokens) =>
            'text' in t ? (
              <Fragment key={i}>{t.text}</Fragment>
            ) : (
              <Field key={i} variable={t.variable} value={valueOf(values, t.variable)} after={t.after} stacked={isStacked(tokens, i)} onChange={(v) => onValues({ ...values, [t.variable]: v })} />
            ),
          )}
        </div>
      ) : (
        <p className="linked">
          {r.source ? 'PromptShelf links to this resource instead of copying it. Read it at the original source.' : 'The original source for this resource is unavailable.'}
        </p>
      )}
      <dl className="meta">
        <div><dt>Author</dt><dd>{r.author}</dd></div>
        <div><dt>License</dt><dd>{r.license}</dd></div>
        {r.source && (
          <div><dt>Source</dt><dd><a href={r.source} target="_blank" rel="noopener noreferrer">{new URL(r.source).hostname.replace(/^www\./, '')}</a></dd></div>
        )}
        {page && (
          <>
            <div><dt>Type</dt><dd className="cap">{r.type}</dd></div>
            <div><dt>Category</dt><dd>{r.category}</dd></div>
            {r.tools.length > 0 && <div><dt>Tools</dt><dd>{r.tools.join(', ')}</dd></div>}
            {r.tags.length > 0 && <div><dt>Tags</dt><dd>{r.tags.join(', ')}</dd></div>}
          </>
        )}
      </dl>
      <div className="acts">
        <PrimaryAction resource={r} actions={actions} main />
        <StarButton resource={r} actions={actions} />
        {children}
        {isEdited(values) && (
          <button type="button" className="btn" aria-label={`Reset fields in ${r.title}`} onClick={reset}>Reset</button>
        )}
      </div>
    </div>
  );
}

export const Toast = ({ toast }: { toast: { message: string; visible: boolean } }) => (
  <div className={`toast${toast.visible ? ' show' : ''}`} role="status">{toast.message}</div>
);
