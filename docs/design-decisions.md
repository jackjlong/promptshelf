# Design decisions

Reference: [`prototype/index.html`](../prototype/index.html), a self-contained prototype with six sample prompts.

## Approved

The alternatives describe the tradeoffs of each choice. They are not a record of designs that were built or tested.

### Shelf by default, with Index as an option

- **Decision:** First-time visitors see Shelf. Index is one click away, and an explicit choice of view is remembered.
- **Why:** Shelf suits browsing. Index suits people who know what they want and need to scan or compare quickly.
- **Alternatives:** Shelf only slows repeat lookup. Index by default is efficient but less inviting. Always reopening in Shelf ignores a stated preference.

### Featured pair with pastel illustrations

- **Decision:** Shelf opens with two illustrated pastel cards. Each has its own Copy and Star controls, separate from opening the preview.
- **Why:** The pair gives the page a focal point, and the illustrations hint at what each prompt does. Independent controls allow copying or saving without opening anything.
- **Alternatives:** A uniform grid has no focal point. Illustrating every card adds noise and upkeep. Putting actions only in the preview adds a step.

### Light floating side preview

- **Decision:** Opening a prompt from Shelf shows it in a light panel floating at the side.
- **Why:** The full prompt is readable while the shelf stays visible for context.
- **Alternatives:** A separate page loses the browsing position. A centered modal covers more of the shelf. Expanding cards in place shifts the layout.

### Editable inline placeholders

- **Decision:** Placeholders are edited directly inside the prompt text, and Copy uses the entered values.
- **Why:** Each value is written in context, and the result is visible before copying.
- **Alternatives:** A separate form splits fields from the text. Editing after pasting makes placeholders easy to miss. Making the whole prompt editable risks accidental changes.

### Search-led desktop header

- **Decision:** Option A. One row holds the wordmark, an expanded search field, a compact Shelf/Index switch, and favorites. Tab order follows the same sequence.
- **Why:** Search gets the most space, and every control stays in one row.
- **Alternatives:** Option B, library tabs, puts Shelf and Index in a second row beside a smaller search field. Option C, a side rail, moves the view and favorites controls to an icon rail on the left. Neither was chosen for desktop, and neither is in the app.

### Mobile out of scope

- **Decision:** Mobile is not being designed or developed now. The existing narrow layout stays only as a fallback.
- **Future preference:** If mobile work starts, option C's bottom navigation is the preferred starting point. It is not approved or scheduled.

## Provisional

These describe the prototype as built. They are not approved requirements and may change. Items marked **Superseded** are kept only as history.

### Layout

- **App frame:** 1180px maximum width, fixed 760px height, 28px radius. The view scrolls inside it.
- **Shelf:** 26px top, 24px side, and 32px bottom padding. The featured pair has two equal columns, a 16px gap, 24px card radius, and 182px art height. The remaining prompts use two columns with a 40px gap.
- **Filtered pair:** If only one featured prompt matches, its card spans both columns.
- **Index:** The list column is `minmax(260px, 34%)`; the detail pane takes the rest.
- **Superseded header:** Search was right-aligned with a 360px maximum width, after the wordmark and view switch. The approved search-led header replaces it.
- **Header:** Search is centered in the free space, 600px maximum width including 12px side padding. Header gaps are 12px. The view switch has 13px labels and a 12px radius.
- **Controls:** Main buttons and stars are 42px high with a 14px radius. View buttons are 36px high.

### Colors

| Use | Shelf | Index |
| --- | --- | --- |
| Background | `#fcfcfe` | `#fff` |
| Text | `#1b1d29` | `#17191c` |
| Muted text | `#5c6173` | `#5d6269` |
| Lines | `#e3e5ee` | `#e4e6e9` |
| Accent | `#3d56c9` | `#1c63c7` |
| Soft fill | `#f0f1f7` | `#f3f4f6` |
| Placeholder fill | `#e3e8fc` | `#dfeafa` |

The featured cards are blue `#d9e8fc` and lavender `#e6defb`, with muted text `#4a5068`. There is no dark theme.

### Type

- System sans-serif stack, 15px with 1.5 line height. Illustrations also use system monospace.
- Shelf heading 32px, detail heading 25px, featured title 21px, brand and other card titles 17px. Headings use weight 600.
- Prompt text is 15px with 1.62 line height. Placeholder inputs are 16px on coarse pointers.

### Drawer

- 400px wide, inset 12px from the top, right, and bottom, with 22px padding and a 24px radius.
- Background `#fbfbffd9` with a 30px blur and 1.7 saturation, over a `#10131f38` scrim.
- Slides in from 40px over 0.38s. Reduced-motion settings disable animation.
- Closes with the close button, the scrim, or Escape. The header and view are inert while it is open.

### Breakpoint and narrow fallback

**Superseded as a mobile direction:** this section records the current fallback, not a mobile design to build on. See [Mobile out of scope](#mobile-out-of-scope).

- The compact layout applies when the app container is 599px wide or less. This is a container query, not a viewport query.
- Shelf becomes one column with a 27px heading. Search moves to its own row, and the view buttons show icons only.
- Index hides its detail pane, so selecting a row opens the sheet.
- The side drawer becomes a bottom sheet: 8px side and bottom insets, 88% maximum height, 28px radius, entering from 60px below.
- The app frame keeps its fixed 760px height at every width.

### Persistence and reset

- `localStorage` holds the chosen view (`promptshelf-view`) and stars (`promptshelf-favs`). If storage is unavailable, the app still works but does not remember them.
- Placeholder edits live in memory only. They survive closing the preview, searching, and switching views, but not a reload.
- Copy from a card or a preview includes edits. Empty fields copy as `[label]`, with a reminder to fill them in.
- Reset appears once a prompt has edits and clears only that prompt's fields, with no confirmation or undo.
- If clipboard access fails, the app tries the browser's older copy command, then selects the prompt text for manual copying.
