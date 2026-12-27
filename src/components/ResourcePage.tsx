import { useRef } from 'react';
import { copyText, selectText, useEdits, useFavorites, useToast } from './hooks';
import { CopyButton, Detail, Toast, type Actions } from './parts';
import { fillText, hasMissing, type Resource } from './resource';

export default function ResourcePage({ resource }: { resource: Resource }) {
  const { valuesOf, setValues } = useEdits([resource]);
  const values = valuesOf(resource.id);
  const { favorites, toggle } = useFavorites();
  const { toast, say } = useToast();
  const root = useRef<HTMLDivElement>(null);

  const actions: Actions = {
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: toggle,
    copy: async (r) => {
      const ok = await copyText(fillText(r, values), root.current!);
      if (!ok) selectText(root.current);
      say(!ok ? 'Text selected. Copy it from here.' : hasMissing(r, values) ? 'Copied. Fill in the [brackets].' : 'Copied');
      return ok;
    },
  };
  const copyLink = async () => {
    const ok = await copyText(location.origin + location.pathname, root.current!);
    say(ok ? 'Link copied' : 'Copy the link from the address bar.');
    return ok;
  };

  return (
    <div ref={root}>
      <Detail resource={resource} values={values} onValues={(v) => setValues(resource.id, v)} actions={actions} say={say} page>
        <CopyButton label={`Copy link to ${resource.title}`} text="Copy link" onCopy={copyLink} />
      </Detail>
      <Toast toast={toast} />
    </div>
  );
}
