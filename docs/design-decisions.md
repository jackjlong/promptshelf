# Design decisions

Reference: [`prototype/index.html`](../prototype/index.html), a self-contained prototype with six sample prompts.

## Approved

The alternatives describe the tradeoffs of each choice. Lettered options were compared as prototypes; the others are not a record of designs that were built or tested.

### Shelf by default, with Index as an option

- **Decision:** First-time visitors see Shelf. Index is one click away, and an explicit choice of view is remembered.
- **Why:** Shelf suits browsing. Index suits people who know what they want and need to scan or compare quickly.
- **Alternatives:** Shelf only slows repeat lookup. Index by default is efficient but less inviting. Always reopening in Shelf ignores a stated preference.

### Graphite theme

- **Decision:** Graphite is the only active theme, used by Shelf, Index, the side preview, and resource pages. It has a near-black graphite page, warm off-white text, borderless compact cards set apart by tone, and muted blue and lavender gradients on the featured pair. Layout and navigation are unchanged.
- **Why:** Warm neutrals soften the contrast of a dark page. Tonal cards separate without a grid of outlines, and the muted gradients keep the featured pair as the focal point.
- **Alternatives:** Original B used a near-black `#0a0a0b` page. Smoke (`#0b0b0b`) kept outlined cards with no fill at rest. Umber (`#1b1917`) was browner, with outlined cards and a tan accent. The earlier light palettes gave Shelf and Index separate colors. None of these is in the app, and there is no theme switch.

### Fan logo

- **Decision:** Option C3, Fan. A warm ivory sheet marked `>_` sits on rotated lavender and blue sheets. One file, [`logo.svg`](../public/logo.svg), is the favicon and the 30px mark beside the PromptShelf wordmark in the library and resource page headers.
- **Why:** The stacked sheets suggest a collection, and `>_` suggests prompts. The ivory, lavender, and blue echo the Graphite text and featured pair. A single file keeps the favicon and headers identical.
- **Alternatives:** Paper and Keycap were the other two marks compared in the header. The text-only wordmark had no mark to use as a favicon. None of the three was chosen.

### Curated Shelf with a grouped Index

- **Decision:** Shelf is a selection: the featured pair, then Development, Testing, and Research with three handpicked resources each. Index holds everything in flat, collapsible groups with counts. "View all" on a Shelf section opens Index at that group, expanded. Searching or showing favorites covers the whole library from either view and lists the matches by group, all open.
- **Why:** With 100 resources, a Shelf of every card was too long to browse, and an ungrouped Index was hard to scan. A short selection gives a starting point, and groups let people skip what they do not need. Search never depends on which view or groups are open.
- **Alternatives:** Keeping every card on Shelf repeats Index at greater length. Automatic picks, such as the newest, need no upkeep but lose the editorial choice. Nested categories add a level to open for groups of 7 to 32 resources. Allowing only one open group prevents comparing two. Filter chips hide the other groups and their counts.
- **Upkeep:** Groups, picks, and the group that starts open are set in [`collections.ts`](../src/components/collections.ts). A category that is not listed there appears under Other, so nothing is hidden.

### Featured pair with illustrations

- **Decision:** Shelf opens with two illustrated cards, one blue and one lavender. Each has its own Copy and Star controls, separate from opening the preview.
- **Why:** The pair gives the page a focal point, and the illustrations hint at what each prompt does. Independent controls allow copying or saving without opening anything.
- **Alternatives:** A uniform grid has no focal point. Illustrating every card adds noise and upkeep. Putting actions only in the preview adds a step.

### Compact Shelf cards in three columns

- **Decision:** Option D, hybrid. On desktop, the illustrated pair stays at the top and the [handpicked sections](#curated-shelf-with-a-grouped-index) follow as compact cards in three columns. Every card keeps its own Copy and Star controls.
- **Why:** The pair keeps its focal point, while the compact cards show more prompts at once.
- **Alternatives:** Option A, two columns, kept the earlier plain list below the pair and shows fewer prompts per row. Option B, three columns, made every card compact and dropped the illustrations. Option C, masonry, added prompt excerpts in cards of uneven height, which are harder to scan in order. None of the three was chosen.

### Full-width Index rows with the side preview

- **Decision:** Option B, side preview. Index rows use the full width inside their group. Each row shows the title and summary, and opens the same side preview as Shelf. Copy and Star work from the row without opening it. The summary is hidden from 600px to 920px. Rows no longer show a category, because the group heading replaces it.
- **Why:** The full width leaves room to compare summaries, and both views open prompts the same way.
- **Alternatives:** Option A, expand rows, opened the prompt inside the list and pushed later rows down. Option C, a reading feed, showed every prompt in full, which makes scanning slow. The earlier list with a permanent detail pane left too little room for summaries. None of the three was chosen.

### Floating side preview

- **Decision:** Opening a prompt from Shelf or Index shows it in a panel floating at the side.
- **Why:** The full prompt is readable while the shelf or list stays visible for context.
- **Alternatives:** A separate page loses the browsing position. A centered modal covers more of the view. Expanding cards in place shifts the layout.

### Editable inline placeholders

- **Decision:** Placeholders are edited directly inside the prompt text, and Copy uses the entered values.
- **Why:** Each value is written in context, and the result is visible before copying.
- **Refinement:** Option A, inline, with a touch of option C, read first. Fields stay editable at all times, but their blue fill is quiet at rest so the prompt reads as text. Hover brings back the full fill, and focus adds an accent ring. Long values wrap in place, and values with line breaks, such as logs, become one block. Neither is cut off or scrolls on its own.
- **Alternatives:** Option B, a form above the text, splits fields from their context. Option C, read first, is the calmest to read but puts a Customize step before editing. Option D, guided, fills one field at a time, which is slow when only one matters. Editing after pasting makes placeholders easy to miss. Making the whole prompt editable risks accidental changes.

### Search-led desktop header

- **Decision:** Option A. One row holds the wordmark, an expanded search field, a compact Shelf/Index switch, and favorites. Tab order follows the same sequence.
- **Why:** Search gets the most space, and every control stays in one row.
- **Alternatives:** Option B, library tabs, puts Shelf and Index in a second row beside a smaller search field. Option C, a side rail, moves the view and favorites controls to an icon rail on the left. Neither was chosen for desktop, and neither is in the app.

### Inline search with a command palette

- **Decision:** Option D, inline and palette. Typing in the header filters the page at once, as before. ⌘K or Ctrl K, or the small shortcut hint inside the search field, opens the same search as a palette. Both share one query, one set of results, and one selection. Arrow keys move the selection and Enter opens the existing side preview. Escape goes back one step: preview, palette, list, then an empty search.
- **Refinement:** The prototype had a large "Open palette" button above the results. The quiet hint in the header replaces it, so the palette stays discoverable without competing with the content.
- **Why:** Inline results suit browsing and comparing, with Copy and Star in reach. The palette suits jumping to a known prompt by keyboard from anywhere on the page. Sharing state means switching between them loses nothing.
- **Alternatives:** Option A, instant list, is the simplest but has no quick way in from further down the page except `/`. Option B, palette only, hides search behind a dialog and loses results on the page. Option C, a dropdown with a preview, covers the page and adds a second kind of preview beside the drawer. None of the three was chosen.
- **Result order:** Results stay [grouped](#curated-shelf-with-a-grouped-index), where the prototype used a flat list. Title matches come first in each group, and groups containing one come first, so the first result is a title match whenever there is one.

### Mobile out of scope

- **Decision:** Mobile is not being designed or developed now. The existing narrow layout stays only as a fallback.
- **Future preference:** If mobile work starts, option C's bottom navigation is the preferred starting point. It is not approved or scheduled.

## Provisional

These describe the prototype as built. They are not approved requirements and may change. Items marked **Superseded** are kept only as history.

### Layout

- **App frame:** 1180px maximum width, fixed 760px height, 28px radius. The view scrolls inside it.
- **Shelf:** 26px top, 24px side, and 32px bottom padding. The featured pair has two equal columns, a 16px gap, 24px card radius, and 182px art height. From 680px, each handpicked section uses three equal columns with a 14px gap. Those cards have no visible outline, an 18px radius, 16px top and side padding, 10px bottom padding, and summaries limited to two lines.
- **Superseded filtered pair:** Shelf used to filter in place, and a single matching featured card spanned both columns. Matches now appear in groups.
- **Superseded Shelf list:** The remaining prompts used two plain columns with a 40px gap at every desktop width. The approved three-column cards replace it. It remains only as the fallback from 600px to 679px.
- **Index groups:** Native `details` elements inside 24px side padding, separated by 1px lines. Several can be open at once. Testing starts open. Groups with no matches are left out of results.
- **Index:** Rows are 50px high, indented 18px, and separated by 1px lines. The columns are a 16px chevron, then the title and summary at a 4:6 ratio, followed by 38px Copy and Star buttons. Arrow keys move between the rows of open groups without opening a preview.
- **Without JavaScript:** Index cannot open, so a plain list of links to every resource follows Shelf.
- **Superseded Index:** The list column was `minmax(260px, 34%)` and a detail pane took the rest. The approved full-width rows replace it.
- **Superseded header:** Search was right-aligned with a 360px maximum width, after the wordmark and view switch. The approved search-led header replaces it.
- **Header:** Search is centered in the free space, 600px maximum width including 12px side padding. Header gaps are 12px. The view switch has 13px labels and a 12px radius.
- **Search palette:** 600px wide, 560px maximum height, 20px radius, on `#1e1d1c` over the drawer's scrim. Options are 54px high with the title, summary, and group. The selected option is `#302e2b`; the selected inline row uses the soft fill. Matched words use the accent color.
- **Controls:** Main buttons and stars are 42px high with a 14px radius, except in Index rows. View buttons are 36px high.

### Colors

These are the values of the approved [Graphite theme](#graphite-theme), shared by every view.

| Use | Color |
| --- | --- |
| Background | `#131312` |
| Text | `#f3efe8` |
| Muted text | `#aaa59d` |
| Lines | `#292826` |
| Accent | `#aebfe6` |
| Soft fill | `#242321` |
| Placeholder fill: rest, hover, focus | `#262a35`, `#35405c`, `#2a3247` |
| Selected view | `#43403c` |
| Compact card, hover | `#1c1b1a`, `#232220` |

The featured cards are 155° gradients: blue `#263a4c` to `#1b2836` with muted text `#b9c6d2`, and lavender `#393250` to `#272336` with muted text `#c8c2d6`.

### Type

- System sans-serif stack, 15px with 1.5 line height. Illustrations also use system monospace.
- Featured heading 25px, Shelf section headings 22px, Index group headings 18px at weight 550, detail heading 25px, featured title 21px, brand 19px at weight 625 (16px in the narrow fallback), compact card titles 16px. Other headings use weight 600.
- Compact card summaries are 13.5px. Index titles are 14px at weight 550; summaries are 13px.
- Prompt text is 15px with 1.62 line height, or 16px on coarse pointers. Placeholders match the text around them.

### Drawer

- 400px wide, inset 12px from the top, right, and bottom, with 22px padding and a 24px radius.
- Background `#1e1d1ceb` with a 30px blur and 1.7 saturation, over a `#0000008c` scrim.
- Slides in from 40px over 0.38s. Reduced-motion settings disable animation.
- Takes keyboard focus as it opens, before the slide finishes.
- Closes with the close button, the scrim, or Escape. The header, view, and palette are inert while it is open.
- Focus returns to where the preview was opened: the card or row, the search field, or the palette.

### Placeholder fields

- Empty fields show `[label]` in the accent color. Entered values use the text color, so what is left to fill in stands out.
- The fill follows each line of a wrapped value, and a full stop, comma, colon, or semicolon after a field stays with its last word. A value with line breaks is a full-width block with a 6px radius, and that punctuation sits inside it.
- Labeled fields on consecutive lines, such as Expected and Actual, have 5px of extra space between them, so their fills do not touch. Fields inside sentences and the text around them keep the normal line spacing. A multiline block keeps its own 4px margins instead.
- Return moves to the next field and does nothing in the last one, so focus is never lost. Shift+Return adds a line. Pasted line breaks are kept.
- The drawer and resource pages use the same fields. In the drawer, the prompt text scrolls; on a page, the page does.

### Search keyboard and focus

- `/` focuses the search field. ⌘K or Ctrl K opens and closes the palette, and does nothing while a preview is open.
- With an empty query, the palette lists the whole library, or only favorites if that filter is on. The header field has no selection until a search starts.
- Moving through the inline results skips closed groups and leaves them closed. The palette lists every result.
- The selection wraps at both ends, and resets when the search or favorites filter changes.
- Focus stays in the search field while the selection moves, exposed through `aria-activedescendant`. The number of results is announced when the search changes, by the palette while it is open and by the page otherwise. Opening or closing the palette does not repeat it.
- The palette's result list is not a Tab stop. Tab moves between its search field and the "Back to list" button.
- Closing the palette returns focus to where it was opened, and scrolls there if needed:
  - From a row in the results or Index, focus goes to the row of the prompt now selected, so the selection made in the palette is kept. If the selection did not change, focus returns to the same link or button. If that row is gone or in a closed group, focus goes to the search field.
  - From a card or a group heading, focus returns to it, or to the search field if it is gone.
  - From the header, focus goes to the search field.

### Breakpoint and narrow fallback

**Superseded as a mobile direction:** this section records the current fallback, not a mobile design to build on. See [Mobile out of scope](#mobile-out-of-scope).

- The compact layout applies when the app container is 599px wide or less. This is a container query, not a viewport query.
- Shelf becomes one column. Search moves to its own row, and the view buttons show icons only.
- Index rows show only the title, with Copy and Star. Selecting a row opens the sheet.
- The side drawer becomes a bottom sheet: 8px side and bottom insets, 88% maximum height, 28px radius, entering from 60px below.
- The app frame keeps its fixed 760px height at every width.

### Persistence and reset

- `localStorage` holds the chosen view (`promptshelf-view`) and stars (`promptshelf-favs`). If storage is unavailable, the app still works but does not remember them.
- "View all" counts as choosing Index, so it is remembered like the view switch.
- Open groups are kept while switching views, searching, and showing favorites, and reset on reload. Closing a group within results lasts until the search or filter changes and does not affect the groups chosen while browsing.
- `sessionStorage` holds placeholder edits, one entry per resource (`promptshelf-edits:<id>`). They survive closing the preview, searching, switching views, and moving between the library and a resource page in the same tab, including Back and Forward. They are never put in a URL or in `localStorage`, and the browser discards them with the tab's session.
- Reloading clears edits: all of them from the library, or only that resource's from its own page.
- A page restored by Back or Forward reads the saved edits again, so changes and resets made on another page carry over. If storage is unavailable, edits stay in memory and last until the page is left.
- Copy from a card, a row, or a preview includes edits. Empty fields copy as `[label]`, with a reminder to fill them in.
- Reset appears once a prompt has edits and clears only that prompt's fields, on every page in the tab, with no confirmation or undo.
- If clipboard access fails, the app tries the browser's older copy command, then selects the prompt text for manual copying.
