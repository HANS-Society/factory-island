# FI-1: Put Factory on the map

| | |
|---|---|
| Kind | build |
| Worth | 16,250 UBAI |
| Time limit | 3 hours |
| Depends on | none |
| Allowed paths | `site/data/places.js`, `site/data/regions.js`, `tests/unit/map.test.mjs` |
| Packages | none |
| Tests to pass | `tests/public/map.test.mjs` |

Put the Factory on the map as sections 1 and 2 of `SPEC.md` describe: add `factory` to `places` and to `order` in
`site/data/places.js`, and to `regions` in `site/data/regions.js`. Leave the five other islands exactly as they are.
Add your own tests in `tests/unit/map.test.mjs`.

Trace the outline on the picture itself, in the map's units: the island's shore, its buildings and the tower, with
smooth curves like the five other outlines. Then look at it in the page (`SPEC.md` says how to open it): point at the
island and its outline lights up and its light runs along the shore. The card comes from FI-2, which runs at the same
time, so until it is merged the Factory's marker opens no card.
