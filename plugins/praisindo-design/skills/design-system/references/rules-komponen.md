# Component and layout revisions (DS 2.68 to 2.73)

General rules added after the owner revisions of 2026-11-11 and 2026-11-12: notes and Alerts, card padding, class names, long forms, list pages, sidebar label and search, action row, font weight, and the component fixes CP-01 to CP-07. Each rule has Rule, Meet and Check. The product names of the app are left out.

### CD-21
**Rule.** There is no class `.note` (a coloured box that does the job of an Alert). A note that stays on a page or in a drawer is an `Alert` of intent `info` (CD-08); a real condition is an `Alert` of its own intent; a plain sentence under a title is helper text. A record that can no longer be edited (submitted, accepted, rejected, cancelled) says so in an `Alert` (a status that blocks the action), and its link to the related record sits in the padded quick-action block of the panel, not against the edge
**Meet.** Use `Alert` with `intent`; no local box with its own background, border and icon; helper text is `<p className="mut">`.
**Check.** Search the styles for `.note`; a blocked record shows an Alert; the quick-action block has padding.
**Guarded in Praisindo by** a unit test.

### CD-22
**Rule.** The content of a card and of the panels of a detail page has 16px padding (`--sp-4`), not 20px; the large stat and KPI cards the same
**Meet.** A new card, panel or stat card pads its content 16px; use `Card` and the panel classes of the starter.
**Check.** Inspect the padding of the card body and of the panels; no `padding:20px` in a card or panel.
**Guarded in Praisindo by** a unit test.

### CD-23
**Rule.** A generic class name is never defined twice for different jobs: a bare class such as `.pct` that styles one box also hits the progress ring that uses the same word and squeezes it. A class is named for what it is (`.pdtop`, not `.pct`) and no stylesheet defines a bare class that another component uses with a parent selector
**Meet.** Before adding a class, search the styles for the name; give a component's own box a specific name.
**Check.** Search the styles for the bare name; open the pages that use the other component.
**Guarded in Praisindo by** a unit test.

### DK-21
**Rule.** A long form (five groups of fields or more) has the vertical Wizard as its rail in the right column (DK-24), never a jump rail: a form page always uses the `Wizard`; the `AnchorNav` jump rail stays for the long pages that are not forms.
**Meet.** Build a long form with groups (one step each); do not use `AnchorNav` on a form page.
**Check.** A form of five groups or more in the vertical layout has the vertical Wizard on the right; each step scrolls to its card.
**Guarded in Praisindo by** a unit test.

### DK-22
**Rule.** Every list page has the layout of the List pattern (DK-08, TB-17): the stat cards on top, then ONE card with the tabs (when there are tabs), the toolbar (search combo, Advanced filter, Show / hide columns), the table and the standard Pagination, and the standing notes in Disclaimers. A list built another way is converted, also a monitoring table that sat bare under the KPI cards and the audience preview of a builder (stat cards above a table)
**Meet.** Start from `ListPage` of the examples (or the feature piece `ListTable` when it exists); never a bare table under the stat cards.
**Check.** Each list page has stat cards, one card with toolbar, table and Pagination.
**Guarded in Praisindo by** a unit test.

### SB-34
**Rule.** A label of the sidebar (level 1, 2 and 3) is on one line: when it does not fit it is cut in the middle with an ellipsis and its last word stays visible (the `.mid` markup of TB-20)
**Meet.** Render the label with the middle-cut helper (`midText`) in the sidebar item.
**Check.** A long label shows its beginning and its last word with an ellipsis between; it never wraps.
**Guarded in Praisindo by** a unit test.

### SB-35
**Rule.** The sidebar example of the Design page is built like the real sidebar (`SideNav` in the shell): its labels go through `midText` (SB-34), a menu item can carry the count Chip (SB-23), and the example has a long label so that the cut shows. A change to the markup of one is made in the other
**Meet.** In the Design page example render each label with `midText` and a count with `<Chip selected hidden>`; keep one long label in the example (HTML: `midText` and the same chip markup from `js/ui.js`).
**Check.** The sidebar example on the Design page shows a long label cut in the middle with its last word, and a count chip on an item, like the real sidebar.
**Guarded in Praisindo by** a unit test.

### SQ-01
**Rule.** The sidebar has a search field under the logo that searches the PAGES of the menu of the role (and the entries of its user menu) and the CONTENT the role may read (the articles of the help area, title and text, in the language of the user). A page or an article the role cannot open is never a result. The query is plain text, never a pattern. Data records are not searched unless the owner decides so
**Meet.** `GlobalSearch` (presentational: the hits come in as props) in the sidebar, fed by a search over the menu and the articles that already filters by role.
**Check.** Search a word as two roles: a page or article the role cannot open does not appear; a regular-expression character is searched as text.
**Guarded in Praisindo by** a unit test.

### SQ-02
**Rule.** The results open in a popover to the right of the sidebar (the position of the user menu), in groups Pages and Content with their counts. A result shows an icon, the title and, for content, the sentence around the match; the matches are marked. Up and Down choose (the first is chosen at the start), Enter opens, Esc closes (a second Esc empties the field), `/` puts the cursor in the field. The list scrolls inside the popover (its height stops at the edge of the window) with the group titles on top; no hint line under the list. No result: an empty state with the word searched
**Meet.** Use the keys and groups of `GlobalSearch`; do not add a hint line.
**Check.** Type, press Down, Enter, Esc, `/`; scroll a long list; search a word that matches nothing.
**Guarded in Praisindo by** a unit test.

### SQ-03
**Rule.** Enter or a click on a Page opens its route; on a Content result it opens the article with the word marked in its text (the first match scrolled into view) and a chip with the word under the page head; the chip's close button takes the marks away. The field is emptied after the choice
**Meet.** `GlobalSearch` `onGo`; mark the article text with a `<mark>`; a dismissible `Chip`.
**Check.** Open a content result, see the marks and the chip, remove them with the chip.
**Guarded in Praisindo by** a unit test.

### SQ-04
**Rule.** The field is in the sidebar for every role, between the logo and the menu, also in the off-canvas menu of a phone (the popover is then as wide as the screen); in the collapsed rail it shows when the rail expands on hover or focus (SB-08). `GlobalSearch` has a live example on the Design page
**Meet.** Place the field in the sidebar header; add the example to the Design page (Selection controls).
**Check.** Desktop, collapsed rail on hover, phone menu; the Design page has the example.
**Guarded in Praisindo by** a unit test.

### PP-02
**Rule.** The action row of the sidebar (language, light and dark, notifications, scenarios) shows at most three items; with more than three the first three stay and the rest are in the dropdown of a "more" button (`more_horiz`, to the right of the sidebar like the user menu) at the far right of the row; in the dropdown an item is a row with its icon and its name. An item moved elsewhere (the toolbar) leaves the row, so with three or fewer there is no more button
**Meet.** Build the row from a list and cut it at three; the rest go to the more dropdown with icon and name rows.
**Check.** Add a fourth action: the more button appears and lists it with icon and name.
**Guarded in Praisindo by** a unit test.

### PP-01
**Rule.** My Preferences, under Font size and Table size, ends with a link "Panel items" (the only row of the drawer that is a link). It opens a SECOND drawer (with Back, DR-03) with, for each item of the shell panel (Search, Language, Light and dark, Notifications, Scenarios, Profile; an application lists only the ones it has), a segmented choice Sidebar (default) or Toolbar. The choice is stored with the other preferences (`items`); Reset to defaults brings every item back to the sidebar. With the profile in the toolbar the divider above the user button's place is gone. On a tablet or a phone the items stay where they are (SB-33)
**Meet.** `prefs.items = { search, lang, theme, notif, qa, profile }` each `'sidebar' | 'toolbar'`; a link row at the end of the drawer opens the second drawer; the shell reads `prefs.items` to place every item.
**Check.** Move Language to Toolbar: it leaves the sidebar row and shows in the toolbar; Reset to defaults puts it back; resize below 1100px: nothing moves.
**Guarded in Praisindo by** a unit test.

### PP-03
**Rule.** The toolbar (`header.topbar.tool`) holds the items put there by PP-01, on a desktop only (1100px and wider), at the top of the main column. It is not part of the page frame: it goes away with the page on a scroll down and comes back on a small scroll up (PP-09). The search opens its results under the field, the bell its popover and the profile its menu at the top right. With no item in the toolbar there is no toolbar
**Meet.** Render `header.topbar.tool` only when at least one item has position toolbar and the width is 1100px or more; `position: sticky` only as PP-09 says.
**Check.** Move the profile to the toolbar: its menu opens at the top right; scroll the page down: the toolbar goes with it; move it back: the toolbar is gone.
**Guarded in Praisindo by** a unit test.

### PP-04
**Rule.** My Preferences has Font size and Table size as full-width segmented choices (`SegmentedControl`, label above), under an info Alert (CD-08: "Applies only to you. Brand colors and logos are set in Branding"); no Sidebar setting (the sidebar is automatic by SB-04..SB-07 and SB-30; the round button on its edge still changes it, SB-28 amended) and no Language (the switch is in the sidebar footer); the link to the panel items (PP-01) is last. The footer has "Reset to defaults" (transparent) and "Apply" (fill brand, closes the drawer)
**Meet.** Build the drawer from the info Alert, two `SegmentedControl` fields, the link row and the footer; move language and sidebar out of it.
**Check.** Open My Preferences: Alert, Font size, Table size, Panel items link, footer with Reset to defaults and Apply; no Language or Sidebar field.
**Guarded in Praisindo by** a unit test.

### FW-01
**Rule.** Branding has, under Font family, "Default font weight" (a `RichSelect`): 300 Light, 400 Regular (default), 500 Medium, 600 Semibold. The option reads "{weight} - {name}" with the name in a softer colour (`RichOpt.soft`) and a normal weight, on the same line as the number. The choice is saved with the brand and moves every weight of the app (FW-02)
**Meet.** `Brand.fontWeight` (absent means 400); a `RichSelect` with `soft` on the options in the Branding page.
**Check.** Choose 500, reload: the choice is kept and the whole page is one step heavier.
**Guarded in Praisindo by** a unit test.

### FW-02
**Rule.** The default font weight moves every weight of the app: every `font-weight` of the style files is written `calc(N + var(--fw-shift,0))` and the inline weights of the pages the same. `--fw-shift` is the chosen weight minus 400 (300: -100, 500: +100, 600: +200) and is written only when it is not 0, so 400 changes nothing. A new `font-weight` is written in this form
**Meet.** `buildTokens` writes `--fw-shift`; in CSS and inline styles use `calc(500 + var(--fw-shift,0))`, never a bare number.
**Check.** Search the styles for a bare `font-weight:` number; set weight 300 and 600 and compare.
**Guarded in Praisindo by** a unit test.

### CP-01
**Rule.** `SegmentedControl` has a size: `md` (default) and `sm` (`size="sm"`: 4px 12px around the text in `--fs-xs`, 16px icons). A toggle in the header of a card (a chart switch) is `sm`. The thumb is exactly as wide as one option and centred on it
**Meet.** `<SegmentedControl size="sm" … />` in a card header.
**Check.** The thumb covers the active option with the same margin on both sides.
**Guarded in Praisindo by** a unit test.

### CP-02
**Rule.** `Wizard` fills its container; the label and the support text of a step are on one line cut with an ellipsis, so the steps of a row keep their baselines. In the icon variant the icon sits 8px above its progress bar, the bar has round ends, and an error step is a soft red tile, not a filled one
**Meet.** Use `Wizard`; do not wrap the labels.
**Check.** A row of steps with long labels keeps one line each; an error step is soft red.
**Guarded in Praisindo by** a unit test.

### CP-03
**Rule.** The icon of an `Alert` is centred in its tile (the line height of the icon box equals its height)
**Meet.** Use `Alert`; do not override the tile.
**Check.** Look at an Alert with one line of text and with several.
**Guarded in Praisindo by** a unit test.

### CP-04
**Rule.** The icon of a state (`EmptyState`, `ErrorState`) is in a round soft tile (56px, 40px in the small size; red soft for an error), and the state rule colours only that icon (`.state>.ic`): the icon of a button inside the state (Retry, a call to action) has the colour of the button. A badge in the header of a collapse card keeps the icon colour of its intent (the chevron rule styles only the chevron, `.ccb>.ic`)
**Meet.** `EmptyState` / `ErrorState` with their `icon`; a button inside is a normal `Button`.
**Check.** An error state with a Retry button: the button icon is not red.
**Guarded in Praisindo by** a unit test.

### CP-05
**Rule.** Charts: when the container of a chart changes width after the chart was drawn (a detail page collapses the sidebar while it arrives), the chart is redrawn to fit it
**Meet.** Use the `ApexChart` adapter (ResizeObserver, then a window resize event).
**Check.** Open a page with a chart while the sidebar collapses: the chart fills its card.
**Guarded in Praisindo by** a unit test.

### CP-06
**Rule.** Branding: Default mode is a `Select` like Default language, not two buttons
**Meet.** `Select` with Light and Dark options in the Branding form.
**Check.** The Branding form has two Selects for the defaults.
**Guarded in Praisindo by** a unit test.

### CP-07
**Rule.** The Design page shows the four states of a data area (loading, empty, error, empty with a button) side by side, each in its own card under a caption; the demo of a long name in a table cell has a neutral link
**Meet.** The states section of the Design page uses four cards in a row.
**Check.** Open the Design page, section Feedback: four cards with captions.
**Guarded in Praisindo by** a unit test.

## Select, field popovers, tables and text (DS 2.74 to 2.83)

### SL-01
**Rule.** The `Select` has a list of its own on a device with a mouse or a trackpad (`(hover: hover) and (pointer: fine)`): the field is a button (`.sl-t`, role combobox, haspopup listbox) with the same look and sizes as the native one, and a hidden native `<select>` (`.sl-n`, aria-hidden, the same label and options) keeps the value for forms and scripts. On a touch device, and where there is no `matchMedia` (a server render, unit tests), it stays the native select. The API (`opts`, `val`, `onChange`, `size`, `label`, `err`) does not change
**Meet.** Use `Select`; never style a native select by hand.
**Check.** Desktop: a list opens; phone: the native picker; a form with a Select submits its value.
**Guarded in Praisindo by** a unit test.

### SL-02
**Rule.** The list of a Select is a popover in the overlay host (a table or a drawer never clips it), under the field and above it when there is no room, at least as wide as the field, closed by a press outside, Escape (the topmost overlay) and a choice; the focus returns to the field. A row is 40px (32px in the small size), the chosen row is in the brand colour with a check at the right, the row under the pointer or the focus is highlighted; a long list scrolls inside the popover
**Meet.** Use `Select`; do not build a menu that looks like it.
**Check.** Open a Select near the bottom of a card and of a drawer.
**Guarded in Praisindo by** a unit test.

### SL-03
**Rule.** A Select with more than five options has a search field at the top of its list (the focus goes to it on opening); it filters the options by the text of the label, Down goes to the first row, Enter chooses the first match, and no match says "No results"; five options or fewer have no search field
**Meet.** Pass all options to `Select`; the search appears by itself.
**Check.** A Select of six options has the search; one of five has not.
**Guarded in Praisindo by** a unit test.

### SL-04
**Rule.** Keys of the Select: Down or Up on the field opens the list; in the list Down, Up, Home and End move, Enter or Space chooses, Tab closes, and in a list without a search field the first letter of an option jumps to it
**Meet.** Use `Select`.
**Check.** Operate a Select with the keyboard only.
**Guarded in Praisindo by** a unit test.

### SL-05
**Rule.** Only one Select list is open: a press on another field closes it (only its own field is let through, so its click toggles it) and the focus stays on what was pressed, not on the field of the list. The list follows its field while the page or any area of it scrolls and closes, without taking the focus, when the field leaves the screen; a resize closes it
**Meet.** Use `Select` (its list takes the field as `anchor`).
**Check.** Open a Select, scroll the page: the list follows; open a second Select: the first closes.
**Guarded in Praisindo by** a unit test.

### FP-01
**Rule.** The popover of a field (the calendar of DateField, the list of MultiSelect and RichSelect, the country list of PhoneInput) is never clipped by a card, a drawer or a table: `useFieldPopover(...).float(node)` draws it in the overlay host (`.fpop-fix`, `position: fixed`) under the field, above it when there is no room below, inside the left and right edges (8px), aligned to the right of the field with `end`, above with `up`, as wide as the field for RichSelect and on a phone. It follows the field while the page or any area scrolls and closes, without taking the focus, when the field leaves the screen; a press inside it does not close it, Escape does
**Meet.** Use the DS field components; a new popover uses `float()` of `useFieldPopover`.
**Check.** Open a date popover in a card at the page edge and in a drawer; scroll.
**Guarded in Praisindo by** a unit test.

### FP-02
**Rule.** No field is a native date field (replaces FM-11): a date is the `DateField` (the calendar popover; `min` and `max` disable days; a value set by the page moves the field; a hidden ISO input `name="<id>-iso"` carries the value for forms and tests), a date with a time is a DateField and a Select of the time in steps of 15 minutes; never `<input type="date">`, `datetime-local`, `time` or `month`
**Meet.** `DateField` (props `min`, `max`, `aria`, `err`, `req`); a time of day is a `Select`.
**Check.** Search the project for `type="date"`, `datetime-local`, `type="time"`.
**Guarded in Praisindo by** a browser test.

### TB-25
**Rule.** A table that lists records sorts by its headers: a click on the header of a column sorts up, a second click down, a third puts the rows back in their order; the header says `aria-sort`, shows the arrow, answers Enter and Space, and a column with `sort: false` has no sort. Numbers sort as numbers, text with the collator of the language and digits inside a text as numbers ("R2" before "R10"), rows that compare equal keep their order, the page goes back to the first and the rows sort before they page. A date or a number column that is not its text gives its own sort value. A reference table (permissions, samples) may stay without a sort
**Meet.** Use the table library, or a sort hook in the table of the List pattern.
**Check.** Click each sortable header three times; check `aria-sort` and the keyboard.
**Guarded in Praisindo by** a unit test.

### TB-26
**Rule.** A tab or a section that shows a table (role mapping, definitions, a permission matrix) is a table of the List pattern like the main list: the toolbar (search combo, Show / hide columns), the table with a frozen first column, the sortable headers (TB-25) and the standard Pagination. The explanations that were a paragraph above each table are items of the Disclaimers of the page, together with the note of the page (DC-01)
**Meet.** Build the table like `ListPage`; move the explanations to `Disclaimers`.
**Check.** Every tab with a table has toolbar, sort and Pagination; no explanatory paragraph above a table.
**Guarded in Praisindo by** a unit test.

### TX-01
**Rule.** Every text key that the code asks for with `t('key')` exists in the English and in the Indonesian dictionary, so a raw key (such as `ff.time`) is never on a screen; a key built from a prefix is not looked at
**Meet.** Add the key to both dictionaries in the same change.
**Check.** A test (or a script) collects the keys of `t('...')` and looks them up in both files.
**Guarded in Praisindo by** a unit test.

### CD-24
**Rule.** The label of the action button or link of a Tooltip (`.tt-link`) is always white (`--color-text-white`) on the dark bubble, wherever the bubble sits: a rule of the surroundings (for example `.tw a:not(.btn)` of a table) never colours it.
**Meet.** Use the DS CSS (`55-tooltip.css`); do not recolour a tooltip link.
**Check.** Open a tooltip with an action inside a table: the label is white.
**Guarded in Praisindo by** a unit test.

### CD-25
**Rule.** In dark mode the border of the Tooltip bubble is faint: the subtle neutral border (`--color-border-neutral-subtle`), not the strong one, so the dark bubble does not get a bright outline.
**Meet.** Use the Tooltip of the system; do not restyle its border.
**Check.** Open a tooltip in dark mode: no bright outline around the bubble.
**Guarded in Praisindo by** a unit test.

### CD-26
**Rule.** Only the glyph of the icon of an Alert rings like a bell, the tile behind it stands still: the glyph swings for about a second when the alert shows and again every 10 seconds (`@keyframes alring`, `.al>.ic`); the tile is the `::before` of the icon, turned back by the same angle (`alringback`); it stands still when the user asks for reduced motion; the animation is a transform only and changes nothing of the layout.
**Meet.** Use the Alert of the system; do not add a second animation to its icon.
**Check.** Show an Alert: the icon swings briefly, then again after 10 seconds; with reduced motion it never moves.
**Guarded in Praisindo by** a unit test.

### CD-27
**Rule.** Only the glyph of the icon of an Empty state and of an Error state bounces up and down, like the ring of the Alert icon (CD-26): two small bounces of 4px for about a second when the state shows and again every 10 seconds (`@keyframes stbounce`, `.state>.ic`); the round tile behind the glyph stands still (it is the `::before` of the icon, moved back by the same distance, `stbounceback`, in the colour of `--st-tile`); nothing moves for reduced motion; a transform only.
**Meet.** Use `EmptyState` and `ErrorState` of the system; do not add a second animation to their icon.
**Check.** Show an empty state: the glyph bounces briefly, the round tile does not move; with reduced motion nothing moves.
**Guarded in Praisindo by** a unit test.

### TS-01
**Rule.** The toast is a dark pill: the black surface (`--color-text-black`) with white text, the radius of the Alert (`--r-card`), and a dot of 8px in the colour of the intent (success, info, warning, danger) before the text, no border; the position stays fixed bottom right (DK-19), the text and the roles are unchanged.
**Meet.** Use the toast of the shell; never style a toast per page.
**Check.** Show a toast of each intent: a dark pill with the right dot.
**Guarded in Praisindo by** a unit test.

### WG-03
**Rule.** The `HighlightText` is the pair of a small text and a highlighted text (a figure, an object or a value to stress) with the look of the content of a widget: small text `--fs-sm` in `text-secondary`, the highlight in bold `--fs-h-md` in `text-primary`; it has an alignment (`left`, `right`), an order (`valueFirst`: the big text above the small one, otherwise below) and three sizes (`sm`, `md`, `lg`); the DOM order stays label, value.
**Meet.** Use `HighlightText` for any highlighted figure; do not write a class for it.
**Check.** The Design page shows the three sizes and the four alignments and orders.
**Guarded in Praisindo by** a unit test.

### HT-01
**Rule.** The `HighlightText` is a category of its own: its code is in `components/HighlightText.tsx` and `styles/70-highlight-text.css` (classes `.hlt`, `.hlt-l`, `.hlt-v`, `.hlt-r`, `.hlt-vf`, `.hlt-sm`, `.hlt-lg`), and the Design menu has a page of its own for it under Components, Data, because it is used in many components, not only widgets.
**Meet.** Keep the component, the file and the page of its own.
**Check.** The Design menu lists Highlight text.
**Guarded in Praisindo by** a unit test.

### SG-11
**Rule.** A validation result shown on the Design page (blocking error, warning, information) uses the Alert in its compact variant (`Alert compact`), not a list of its own.
**Meet.** Use `Alert compact` with the intent of the level.
**Check.** The Validation levels example on the Design page shows three compact Alerts.
**Guarded in Praisindo by** a unit test.

### TB-29
**Rule.** The variant of the tabs follows where they sit, on every page: tabs OUTSIDE a card use the underline variant (the tabs above the cards, the tabs of a list page whose card has no border or surface), EXCEPT the tab bar of a detail page, which is segmented too (owner decision 2026-11-17); tabs INSIDE a card use the segmented variant (a tab strip in a card or an entity panel, Key information); a drawer counts as a card, so its tabs are segmented. The context makes the variant (`.card .tabs`, `.drawer .tabs` in the DS CSS), so the markup does not change; the Design page example of the underline variant sits in the documentation card (`.dss`), which is not counted.
**Meet.** Use `Tabs` with no `variant` and put it where it belongs; do not set `variant="seg"` by hand for a tab strip that sits inside a card or a drawer (it is segmented already), and give the tab bar of a detail page `variant="seg"` (it sits outside a card but is segmented).
**Check.** Look at the tab bar of a detail page (segmented), at the tabs of a list page (underline) and at a tab strip inside a card (segmented).
**Guarded in Praisindo by** a unit test.

### TB-30
**Rule.** A segmented tab is as wide as its label: it never grows to fill the tab bar (the bar may fill the width, the tabs sit at the left as on the Tabs page). This holds for the tab bar of a drawer and for the tabs of a card or panel; a tab bar that does not fit scrolls sideways instead of squeezing the tabs.
**Meet.** Use the Tabs of the system with `variant="seg"` (or the drawer tab bar); do not give a tab `flex:1`, `width:100%` or equal columns.
**Check.** Open a drawer with tabs and a card with segmented tabs: each tab is as wide as its text, with the same look as the Tabs page.
**Guarded in Praisindo by** a unit test.

### LD-01
**Rule.** While the page loads it never shows broken content, it shows a skeleton: until the application is drawn the page is a skeleton of the shell (the sidebar and the content, in `index.html`, replaced when the application mounts; it keeps its own greys because the tokens are built by the application, and it stands still for reduced motion); until the icon font is loaded every icon is a small skeleton block (`html[data-icons="wait"] .ic`, never the long word of its ligature), the attribute is set by `index.html` and becomes `ready` when the font is loaded, and `failed` (icons hidden) after 20 seconds; the font stylesheets do not block the first paint (`media="print" onload="this.media='all'"`).
**Meet.** Keep the `index.html` of the starter: the boot skeleton in `#root` or `#app`, the `data-icons` script and the non-blocking font links. The script finds the icon font by reading `document.fonts` with `Array.from(document.fonts)` or `for...of`, never with an array method called on it (`Array.prototype.some.call(document.fonts, ...)` finds nothing: a FontFaceSet is a Set and has no `length`, so `data-icons` stays `wait` and then becomes `failed`, and every icon is transparent); it checks again every 100 ms until the attribute is `ready` and marks `failed` only after 20 seconds (200 checks), and it keeps the listeners of `fonts.load`, `fonts.ready` and `loadingdone`.
**Check.** The audit flags an `index.html` without `data-icons`, with a blocking font stylesheet or with an array method called on `document.fonts`; `node scripts/icons-check.mjs --playwright-from <dir>` opens the `index.html` of a starter (or of the project, `--file`) in headless Chromium and fails unless `data-icons` is `ready` within 5 seconds with an empty and with a warm cache; in the browser hold back the icon font: the icons are grey blocks, never words.
**Guarded in Praisindo by** a unit test and a browser test.

### LD-02
**Rule.** The skeleton that shows before the application is drawn is the skeleton of the page that will appear: the sign-in page gets the two panels of the sign-in screen (the story panel and the form, no sidebar), every other page the shell of LD-01. `index.html` chooses with a script that runs before the first paint (the sign-in skeleton when the address is `#/login`; a project with a session also picks it when nobody is signed in); on a phone only the form shows; the page margin of the skeleton is 0.
**Meet.** Keep the `boot-l` section and the small script of the starter `index.html`; add the project's own session check to the script when the project has a sign-in.
**Check.** Hold the application script back and open `#/login`: the two panels show, not the sidebar; open any other page signed in: the shell shows.
**Guarded in Praisindo by** a unit test.

### TB-31
**Rule.** A stat card above a table is a filter of that table: pressing it narrows the rows to its group, pressing it again (or Total) shows every row (`StatCards` with `k`, `on` and `onStat`, `aria-pressed`). A card that counts something that is not a group of rows (a reach, a number of types) is not a filter. The KPI cards of a result are not stat cards.
**Meet.** Build the stat cards of a list page with `StatCards` and give every item that is a group a `k` and an `on`, and the page an `onStat` that sets the filter of the table.
**Check.** Press a stat card of a list page: the table keeps the rows of that group and the card shows pressed; press it again: every row is back.
**Guarded in Praisindo by** a unit test.

### TB-32
**Rule.** A table the person scrolled sideways stays where it is when they sort by a column title, change the page or the page size. A table library that is rebuilt on those changes must not send the person back to the left edge.
**Meet.** When the element that holds the table is made again (a new `key`), give the new element the `scrollLeft` of the old one (a callback ref that remembers it from the person's own scrolling and sets it again on each frame until the content is wide enough); never reset it to 0.
**Check.** Scroll a wide table to the right and click a column title: the table is sorted and the columns you were looking at are still in view.
**Guarded in Praisindo by** a browser test.

### TB-34
**Rule.** EVERY tab bar (`Tabs`, the tab bar of a drawer: a page, a card, a panel, a drawer) that does not fit its width scrolls sideways, and not only with a scroll bar that many systems hide: the mouse wheel moves it sideways while the pointer is over it and a drag with the mouse moves it (a drag is not a click on the tab under the pointer; a plain click still selects). The active tab scrolls into view; a bar that fits is left alone; the bar never wraps and never cuts a tab without a way to reach it (TB-30). It is done once in the `Tabs` component, so every tab bar has it.
**Meet.** Use `Tabs` of the system (React) or the markup `.tabs` with `js/ui.js` (HTML: the wheel and drag are delegated once for every `.tabs`); the CSS `.tabs.drag{cursor:grabbing;user-select:none}` is in `08-drawer.css`. Do not write a tab bar of your own.
**Check.** Open a page whose tabs do not fit (a narrow window): the wheel moves the tab bar sideways, a drag with the mouse moves it, a click on a tab still selects it.
**Guarded in Praisindo by** a unit test.

### CB-01
**Rule.** The COPY BUTTON (`CopyButton`; it is for any application): every value the user has to carry to another place has an icon button right after it that copies it: a password, a one-time code (OTP), a phone or WhatsApp number, an email, an account or virtual-account number, an amount to pay, a reference or an ID; the value stays readable text. The button is an icon-only link Button (type link, intent neutral, small; `md` for a field-size line) with the icon `content_copy` and the accessible label and tooltip "Copy {name of the value}"; one click copies the value as the user will use it (not the label); the icon is a check for two seconds and a toast says that the value was copied; when the browser refuses the toast says so (danger). It never sits on a secret that is not meant to be moved.
**Meet.** React: `<CopyButton value label />` after the value (`lib/copyText.ts` is the clipboard helper, with the texts `cp.aria`, `cp.done`, `cp.fail`). HTML: `copyButton({ value, label })` of `js/copybutton.js`, the click is handled once for the page.
**Check.** Open a screen that shows a password, a code, a number or an email: each has the small copy icon after it; click it: the value is on the clipboard, the icon is a check and a toast says so.
**Guarded in Praisindo by** a unit test.

### BT-10
**Rule.** The buttons of a choice group (`.seg`) are as wide as their label: no button grows to fill the row (no `flex` on `.seg .btn`); the group wraps to the next line when it does not fit.
**Meet.** Use the `.seg` group of the system; do not give its buttons `flex:1` or `width:100%`.
**Check.** A choice group of buttons: each button is as wide as its text.
**Guarded in Praisindo by** a unit test.

### CT-01
**Rule.** Every line or area chart is drawn like the Opportunity trend chart: smooth lines of 2px, a soft solid fill of 12%, no marker on the points, and a shared tooltip (`shared: true`, `intersect: false`) that lists the value of every series when the pointer is over a point. It is done once, in `withChart`; a bar chart, a donut and a mixed chart (a series with a type of its own) keep their own look.
**Meet.** Build every chart with `withChart` (the starter `optional/adapters/chartBase.ts` has `multiLine`); do not style a line or area chart by hand.
**Check.** Open a line or area chart: smooth lines, no markers; hover a point: one tooltip lists every series.
**Guarded in Praisindo by** a unit test.

### DK-24
**Rule.** A stepper form page has two layouts, chosen on that page. In both the action buttons of the form (Back and Next, Save, Cancel, Publish) are in a card without a header (`Card` with `title=""`) in the side column on the right and the sections of the form are in the left column; the layouts differ only in where the `Wizard` is: horizontal (the default) has the numbered Wizard along the top of the content, one step at a time, Back and Next move between the steps; vertical has the vertical Wizard as the rail in the right column above the actions card, the whole form is one page of sections and there is no Back and Next. The right column stays in place (sticky) when the page scrolls, its height is the height of the screen (the window less the page padding above and below) and its content scrolls inside it (the cards in it never shrink, so nothing is cut). The choice is an icon toggle (`SegmentedControl` with the options Horizontal and Vertical, like the Kanban and Table toggle of a list) at the right end of the page title; it belongs to that page only (it is not a setting of all forms and it is not in My Preferences) and is remembered for the user per page. A form page always uses the `Wizard`, never a jump rail.
**Meet.** Put the toggle in the actions of the page header of the stepper form; keep the choice per page (the starter has the classes `.sbstack`, `.stpv`, `.stpa` and `.odstk`); build every step as a section in the vertical layout; put the action buttons in the card on the right in both layouts.
**Check.** Open a stepper form: the steps on top of the content and Back and Next in the card on the right; press Vertical in the icon toggle at the right of the title: the vertical Wizard is in the right column above the actions card and the form is one page without Back and Next; reload: the choice is kept; another form page keeps its own choice.
**Guarded in Praisindo by** a unit test.

### DK-25
**Rule.** The number in the circle of the jump rail (`.anv-n` of the `AnchorNav`) is in the secondary text colour (`--color-text-secondary`) when it is neither hovered nor the current one; the hovered number is brand strong on the brand soft circle and the current one is white on the brand circle.
**Meet.** Use the `AnchorNav` of the system and its stylesheet; do not recolour the numbers.
**Check.** Open a long form with the jump rail: the numbers of the other sections are grey, the current one is white on the brand circle.
**Guarded in Praisindo by** a unit test.

### CD-28
**Rule.** A Tooltip is shown only while the pointer is on its trigger or on its bubble, or while the trigger has keyboard focus. A focus that a mouse click gave does not open it and a mouse press closes it, so it never stays after the pointer has left.
**Meet.** Use the `Tooltip` of the system as it is (`onPointerDown` of a mouse closes it, `onFocus` opens it only for `:focus-visible`); do not keep a tooltip open on your own.
**Check.** Click a trigger with a tooltip, move the pointer away: the tooltip is gone; Tab to a trigger: it shows.
**Guarded in Praisindo by** a unit test.

### DK-26
**Rule.** On a form page, above the card of actions, the right panel holds a tools row: Tips (a lightbulb with a count) always; Recent activity (a history button) only on a form of a record that already exists (an add form has no activity yet); Data readiness (a dot: success, warning or danger) only when the page depends on data that needs an integration, and then for every role, one row per source system with its state. The row is horizontal (`.anv-tools`) and each button opens a drawer.
**Meet.** Build the tools row with the classes `.anv-tools` and `.anv-b.jtl`; pass the tips always, the activity only for an existing record, the readiness only for a page with integrated data; never hide the readiness behind a permission.
**Check.** Open an add form: Tips only; open an edit form: Tips and Recent activity; open a form that needs source data as any role: Data readiness is there and names the systems.
**Guarded in Praisindo by** a unit test.

### DK-27
**Rule.** ONE rule for every form page (the whole of DK-17 and DK-24, with DK-01, DK-02, DK-21 and DK-26 as its parts), in the Design System, in the examples and in the starters: the fields are grouped first (DK-28): every card has a title that says what its fields hold (never the page title, never one card with `GroupTitle` captions for the groups), a step of a stepper form holds one or more cards (DK-28), a form of several groups is a stepper form (the `Wizard`, horizontal or vertical, DK-24) and a form of one group has one card and no Wizard; the buttons are the card of actions without a header (`Card title=""`) in the right column, never the footer of a card, stacked Back, the primary action and Cancel LAST at the bottom (DK-29); the tools row (DK-26) is above that card; leaving with unsaved changes asks in the warning dialog (DR-06). `FormShell` does all of it.
**Meet.** Build every add and edit page with `FormShell` (the example `features/examples/FormPage.tsx`): `groups` for several groups (one step each, `cards` for the cards of a step, DK-28) or `cardTitle` for one group, `footer` for the buttons of the action (never Cancel, FormShell draws it, DK-29), `tips`, `dirty` and `onLeave`. Never `<Card footer=...>` and never `GroupTitle` between the groups of a form page.
**Check.** The audit flags a form page that has one `Card` with several `GroupTitle` and a form page whose `Cancel` and `Save` are the `footer` of a `Card`; open the example form: one card per group, the Wizard, the buttons in the card on the right.
**Guarded in Praisindo by** a unit test and the audit.

### DK-28
**Rule.** On a form page the fields are GROUPED FIRST so that the page is tidy: related fields go together (side by side in a pair when they are short, `.g2`) in a card whose title says what its fields are, and the cards that belong together are one step of the stepper form. A step is NOT forced to be one card: a step holds one or more cards or sections (`FormShell` `groups[].cards`; a group with `body` alone is one card titled like the step); a form of one step has its cards on the page without a Wizard. DK-17 (a card title is never the page title, no `GroupTitle` captions between groups in one card) and DK-27 stay. This changes the clause "one card per group" of DK-02, DK-17, DK-24 and DK-27 to "one step per group, one or more cards in a step".
**Meet.** List the fields of the form, group them by topic before you build the page, give every group of related fields a card with its own title, and put the cards that belong together in one step (`groups` with `cards`).
**Check.** Open the form: each card names what its fields are, related fields are together, a step may show two or more cards, and there is no `GroupTitle` between groups inside one card.
**Guarded in Praisindo by** a unit test.

### DK-29
**Rule.** The card of actions of a form page (`Card title=""`, DK-24), in the horizontal and in the vertical layout, stacks its buttons top to bottom as Back (outlined, only on a step that has one before it), the primary action (Next, Save, Publish, Generate; fill) and Cancel (transparent) LAST, at the bottom. `FormShell` draws Cancel itself, so the `footer` a page gives holds the buttons of its action only. This is the order of the stacked card of actions; BT-01 (Cancel next to a primary is transparent) stays and the footers of drawers and dialogs keep their order.
**Meet.** Pass `footer` with the action buttons only; do not put a Cancel button in it.
**Check.** Open a form page in both layouts: Back (when there is one), then Next or the action, then Cancel at the bottom of the card; the audit flags a Cancel button in the `footer` of a `FormShell`.
**Guarded in Praisindo by** a unit test and the audit.

### DK-31
**Rule.** A section of a form whose items repeat (recommendation candidates, contacts, any list the person adds to) is ONE card with a table of the items: columns that say what each item is, and Edit and Remove on every row. Add (in the header of the card) and Edit open a drawer with the fields of ONE item, Cancel last (DK-29); Save checks the item and puts it in the table, so the table always shows the latest data; Cancel leaves the table as it was. The drawer is for an item of a list inside a form page; the record of the page itself is never edited in a drawer (DK-01). It replaces DK-30 (one card for each item), which confused the person.
**Meet.** One `Card` with the actions Add and Remove all in its header, a table with the columns of the item and a last column with the icon buttons Edit and Remove (with `aria-label`); a `Drawer` with the fields and the footer Cancel, Save; the item is validated when Save is pressed and the table is changed only then.
**Check.** Press Add: a drawer with the fields opens; fill it and Save: the new row is in the table and the drawer is closed; press Edit on a row, change a field and Save: the row shows the change; an invalid field keeps the drawer open with its message.
**Guarded in Praisindo by** a unit test.

### CT-02
**Rule.** The legend of every chart is under the chart (`legend.position: 'bottom'`); it is done once in `withChart` (`legendBottom`); a chart that hides its legend keeps it hidden.
**Meet.** Build every chart with `withChart` (the starter `optional/adapters/chartBase.ts` has `legendBottom`); do not move a legend to the top or the side.
**Check.** Open a chart with a legend: the legend is under the chart.
**Guarded in Praisindo by** a unit test.

### PIC-01
**Rule.** The people of the organisation (the signed-in person, a colleague in a list, a suggestion, an activity log row, a profile card) show an illustration picture in the `Avatar` (`variant="picture"`); a customer shows initials (`variant="initials"`, the default). Entity icons, product and issuer logos and the system avatar do not change. The picture is not a photo and there is no upload.
**Meet.** Use `Avatar` from `design-system/components/Avatar.tsx`; the size is the class of the place (`hav` 36px, `av` 32px, `c3av` 80px); never draw initials for a person of the organisation or a picture for a customer.
**Check.** Open the user menu, a profile card and a list of colleagues: a picture; open a customer: initials.
**Guarded in Praisindo by** a unit test.

### PIC-02
**Rule.** The picture of a person is chosen from the full name by a stable hash (`avatarOf` in `design-system/components/avatarOf.ts`: FNV-1a, 32 bit; picture `h % 40 + 1`, tint `floor(h / 40) % 6`, set from the hash), so the same person always has the same picture on every screen. The user form has no gender field.
**Meet.** Call `avatarOf(name)` and `avatarSrc`; do not store or pick a picture by hand; the 80 files are in `assets/avatars`.
**Check.** The same name shows the same picture in the user menu and in a list.
**Guarded in Praisindo by** a unit test.

### PIC-03
**Rule.** The pictures are licensed CC BY 4.0 ("Toon Head" by Johan Melin, DiceBear): the credit is shown in the product (a Help or Credits page, and on the Avatar page of the Design System).
**Meet.** Keep `assets/avatars/NOTICE.md` and show the credit text on a Help or Credits page.
**Check.** The credit with the name of the author and the licence is on a page of the product.
**Guarded in Praisindo by** a unit test.

### DOT-01
**Rule.** Every " · " that separates the parts of one line on the screen is drawn as a small soft dot by `DotText` / `dots()` (the design-system components draw it themselves). The text stays the same: it wraps, cuts, is read and is copied as before. Not replaced: `title`, `aria-label`, `placeholder`, native `<option>`, chart labels, the document title, export and PDF text, the stored content of a log, bullet lists.
**Meet.** Wrap the text of a line with parts in `<DotText>` or `dots(...)`; write the separator in the text as " · "; keep an icon outside the wrap.
**Check.** Look at a line such as "Priority · Active": a dot between the parts, the copied text has " · ".
**Guarded in Praisindo by** a unit test.

### DOT-02
**Rule.** The dot is a 4px circle, 8px on each side, centred with the text, in the colour of the text around it at 40% opacity (`kr-d` in `07-layout.css`; dark mode follows).
**Meet.** Use the CSS of `07-layout.css` unchanged; no other size or colour.
**Check.** A dot beside a red badge is a soft red; in dark mode it follows the text.
**Guarded in Praisindo by** a unit test.

### DOT-03
**Rule.** No screen shows a written " · " (the exceptions of DOT-01).
**Meet.** Every line with parts goes through DOT-01.
**Check.** Open the screens of the product: no " · " is visible as a character.
**Guarded in Praisindo by** an automatic browser test.

### PT-01
**Rule.** My Preferences has "Page tabs" (Tab halaman) as a segmented Off / On directly under Table size, without a drop-down and without a second drawer; Off by default, saved per person; the hint says the limit of 8 and that it is for tablet and desktop.
**Meet.** Use the starter's `PrefsDrawer` and the preference `pageTabs`; do not add a second switch elsewhere.
**Check.** Open My preferences: Off is chosen; choose On, sign in as another person: that person still has Off.

### PT-02
**Rule.** With Page tabs on, every page that is opened stays as a tab in a bar (`WorkspaceTabs`) at the top of the main column, under the topbar or the toolbar, on the white surface; Home is first and cannot be closed; 8 tabs at most, the oldest closes first; a tab is a link with a close button; the tab menu closes this page, the others or all; one tab per record; kept per person for the browser session; not on a phone.
**Meet.** Use `WorkspaceTabs` with `useWorkspaceTabs` (React) or `js/workspacetabs.js` (HTML) and `74-workspace-tabs.css`; do not build another bar. It is not `Tabs`, which switches views of one object.
**Check.** Turn it on, open nine pages: eight tabs stay and Home is still first; narrow the window to a phone: the bar is gone.

### PT-03
**Rule.** The tab of a page with input that is not saved shows a dot, and closing that page from the tab bar asks first (the dialog of DR-06, or the question of the page itself); a tab does not keep the input of a page that was left.
**Meet.** A form page reports it with `useReportDirty(dirty)` (the starter's `FormShell` does). In the HTML starter the forms of the product add the dot and the question themselves.
**Check.** Type in a form, then close its tab: a question appears; choose to stay and the input is still there.
