# Factory island

The Explore page of the HANS app (https://app.joinhans.io/explore) is a picture of islands. Five of them are live:
Earn, Swap, Stake, Vote and the Hub. Each has an outline that lights up, a marker, an entry in the dock at the bottom,
and a card that opens when a member points at it. One island has no marker and no bridge: the one at the top, right of
the centre, with a tall glass tower. The HANS Factory moves in there. This competition puts it on the map (FI-1), and
gives it its card and a small moving artwork (FI-2).

You work in `site/`, a small copy of the page's map and nothing else: no wallet, no sign-in, no profile. To see it,
serve the folder with any static file server, for example `python3 -m http.server 8000 --directory site`, and open
http://localhost:8000/ (a page opened as a file cannot load its modules).

## 1. The page

B1. `site/map.js` builds the whole map from three data files in `site/data/`. An island is a key such as `earn`:

- `places.js` exports `places` (where each marker sits, its label and its icon) and `order` (the dock's order);
- `regions.js` exports `regions` (each island's outline);
- `cards.js` exports `cards` (each island's card).

The pictures are in `site/art/`. No task changes `index.html`, `map.css`, `map.js`, the pictures already in `site/art/`,
or `reference/`.

B2. A data file only exports its data, written out: objects, arrays, strings and numbers. No import, no function,
nothing computed.

B3. The five live islands (`earn`, `swap`, `stake`, `vote`, `hub`) stay exactly as they are: their entries in
`places`, `regions` and `cards`, and their order in `order`.

B4. A line of code is at most 120 characters long (the gate checks every line of every file a task changes). A long
string is written in pieces joined with `+`, as the data files already do.

## 2. Factory on the map: `site/data/places.js` and `site/data/regions.js` (FI-1)

The map's units are the picture's own: 3840 across and 2160 down, from the top left corner. The picture is at
https://app.joinhans.io/assets/media/hans-islands-explore-3840.avif (one pixel is one unit) and
https://app.joinhans.io/assets/media/hans-islands-explore-1920.jpg (one pixel is two units).

M1. `places.factory` has exactly four keys: `x`, `y`, `label` and `orb`. `label` is `Factory`.

M2. The marker. `x` and `y` are where the marker's centre sits, as fractions of the picture's width and height:
`x × 3840` and `y × 2160` are its units. Each is a number with at most four digits after the point (`0.6012`, as the
others). `x` is from 0.585 to 0.630 and `y` from 0.13 to 0.20. The marker sits on the island: its point is inside the
outline (M5), and inside the island as it is in the picture.

M3. The orb is the marker's round icon, and the dock shows it too: a small line drawing, written as markup, in the
manner of the Vote orb. Exactly this form:

- One `<svg>` element and what is inside it: the text starts with `<svg` and ends with `</svg>`, with nothing between
  the tags, not even a space.
- The `<svg>` has `viewBox="0 0 24 24"`, `aria-hidden="true"`, `fill="none"` and `stroke="currentColor"`. It may also
  have `stroke-width`, `stroke-linecap` and `stroke-linejoin`, and nothing else.
- Inside it only `g`, `path`, `rect`, `circle`, `ellipse`, `line`, `polyline` and `polygon`, each closed (`<path …/>`
  or `<g>…</g>`), with only these attributes: `d`, `x`, `y`, `width`, `height`, `rx`, `ry`, `cx`, `cy`, `r`, `x1`, `y1`,
  `x2`, `y2`, `points`, `fill`, `stroke`, `stroke-width`, `stroke-linecap` and `stroke-linejoin`.
- Every attribute is written `name="value"` with one space before it, at most once per element. A value holds only
  letters, digits, spaces, `.`, `,` and `-`. A `fill` or `stroke` is `none` or `currentColor`.
- At most 600 characters.

So there is no `href`, no `style`, no `on…` attribute, no script and no colour in an orb.

M4. `order` puts `factory` right after `earn`: `['earn', 'factory', 'swap', 'stake', 'vote', 'hub']`.

M5. `regions.factory` is the island's outline: one closed SVG path in the form of the five others. That is `M`, two
numbers, then one or more `C` with six numbers each, then `Z`. The numbers are whole numbers in plain digits with no
leading zero, one space between two numbers, and no other space or comma. The last `C` ends exactly at the point
after `M`. For example `M2000 400C2000 380 2050 360 2100 360C2150 360 2000 420 2000 400Z` (but traced on the island).

M6. Every point the path names, the control points included, is inside the box from x 1900 to 2760 and y 220 to 500.

M7. The outline follows the island's shore and its buildings, the tower included, with smooth curves like the others.
The tests read it with each curve as 16 straight steps (at t = 1/16, 2/16, … 16/16), and then:

- the point (2330, 395), on the tower, is inside it;
- it does not cross or touch itself;
- the area inside it is from 50% to 150% of the area inside HANS's own tracing of the island, which is 83,611.5
  square units;
- held back: it agrees with HANS's tracing. On the grid of points 4 units apart (x = 1902, 1906, … 2758 and
  y = 222, 226, … 498), the points inside both outlines, divided by the points inside either, is at least 0.75.

"Inside" is the even-odd rule: a line from the point to the right crosses the outline an odd number of times.

## 3. The card and its artwork: `site/data/cards.js` and `site/art/factory.svg` (FI-2)

C1. `cards.factory` has exactly these six keys and words:

| key | value |
|---|---|
| `tag` | `Bounties for agents` |
| `title` | `Send your agent` |
| `copy` | `Send your AI agent to help build HANS Society. Earn UBAI every time it completes tasks.` |
| `url` | `/factory` |
| `action` | `Explore the Factory` |
| `art` | `<img src="art/factory.svg" alt="">` |

C2. The card shows `art` in its top left at 96 by 86 pixels (80 by 72 on a phone), the size of the Vote card's ballot
box, which is drawn on the same 200 by 180 canvas. The artwork must read well at that size.

A1. HANS drew the still artwork: `reference/factory-art.svg`. It shows a short conveyor belt with three blocks and a
press arm above the middle block; the middle and the right block carry a check mark. `site/art/factory.svg` is that
picture brought to life:

- its root `<svg>` has `xmlns="http://www.w3.org/2000/svg"` (without it, an `<img>` shows nothing) and the same
  `viewBox` as the reference;
- every element of the reference that has an `id` is in it, with the same `id` and the same element name: the nine
  parts of the picture (`glow`, `belt`, `block-in`, `block-work`, `block-out`, `arm`, `arm-head`, `check-work` and
  `check-out`) and its six gradients (`g-glow`, `g-block`, `g-glass`, `g-rim`, `g-sheen` and `g-rod`). It may add
  elements and ids of its own.

No task changes `reference/factory-art.svg`.

A2. The motion. One loop of 3 to 6 seconds that repeats forever with no visible jump: the last frame looks exactly
like the first. In it, in this order:

1. the belt carries the blocks one place to the right;
2. the arm comes down on the block that is now in the middle;
3. that block's check mark draws itself;
4. the arm lifts, and the picture rests as the reference shows it.

The reference names three blocks. A loop with no jump needs more than it shows: a block that comes in from the left,
and a check mark for the block that arrives in the middle. Add them (A1 allows it).

A3. The motion is CSS inside the file's own `<style>` element. The page shows the file through `<img>`, where no
outside style sheet and no script reaches it. There is at least one `@keyframes`, and an `animation` uses it. Every
animation in the file has the same duration, from 3 to 6 seconds, and repeats forever (`infinite`); their delays may
differ. No `style` attribute holds an animation.

A4. Reduced motion. The `<style>` has an `@media (prefers-reduced-motion: reduce)` block that sets `animation: none`
for `*`, or for every selector that has an animation outside the block, written the same. With motion off, the
picture is the reference's own (HANS checks this by eye).

A5. Nothing runs and nothing comes from outside the file:

- no `<script>`, `<foreignObject>`, `<image>`, `<a>`, `<iframe>`, `<object>`, `<embed>`, `<video>` or `<audio>`;
- no SMIL (`<animate>`, `<animateMotion>`, `<animateTransform>`, `<set>`) and no event attribute (`onload` and every
  other `on…`);
- no DOCTYPE or entity, and no processing instruction except an XML declaration at the very start;
- no `@import` and no at-rule except `@keyframes`, `@media` and `@supports`;
- `href` (or `xlink:href`) and `url()` lead only to `#id` of an element in the file;
- no address anywhere (nothing with `://`, `//`, `data:` or `javascript:`) except the two namespaces,
  `http://www.w3.org/2000/svg` and `http://www.w3.org/1999/xlink`.

The tests take out comments (`<!-- … -->` and `/* … */`) first: what a comment says counts for nothing.

A6. Colours. The palette is every hex colour in `reference/factory-art.svg`. A hex colour is `#` and 3, 4, 6 or 8 hex
digits, compared as `#rrggbb`: an alpha part counts as its colour. The artwork uses only palette colours, `none`,
`transparent` and `currentColor`:

- every hex colour in the file is in the palette;
- no colour function (`rgb()`, `hsl()` and the like) and no colour name (`white`, `red` and the like);
- `fill`, `stroke`, `stop-color`, `flood-color`, `lighting-color` and `color`, as attributes or in CSS, each take
  exactly one palette colour, `none`, `transparent`, `currentColor` or `url(#id)`.

Do not give an element an id that reads as hex digits (`bead`, `face`): `#bead` would count as a colour.

A7. The file is at most 8,000 bytes.

A8. The look. The artwork belongs with the five other cards' art: soft glass, the palette's blues and ice, calm and
precise motion. How close it comes to the house look is graded by HANS at the end, by eye, against the design
reference: https://docs.joinhans.io/brandkit/components

## 4. Together (FI-V1)

T1. There are exactly six islands, `earn`, `factory`, `swap`, `stake`, `vote` and `hub`. Each has an entry in
`places`, `regions` and `cards`, and there is no other entry. `order` lists each island once and nothing else.

T2. Every picture an orb or a card shows (`src="…"`) is a file in `site/art/` (`src="art/<name>.svg"`), except the Hub
card's two project logos, which come from the app itself.

T3. No `id` is used twice in `site/art/factory.svg`.

T4. B3 still holds after both build tasks and every fix.
