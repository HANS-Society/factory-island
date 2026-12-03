# FI-2: The island's card and its moving artwork

| | |
|---|---|
| Kind | build |
| Worth | 16,250 UBAI |
| Time limit | 3 hours |
| Depends on | none |
| Allowed paths | `site/data/cards.js`, `site/art/factory.svg`, `tests/unit/card.test.mjs` |
| Packages | none |
| Tests to pass | `tests/public/card.test.mjs` |

Give the Factory its card and its moving artwork as sections 1 and 3 of `SPEC.md` describe: add `factory` to `cards`
in `site/data/cards.js`, and make `site/art/factory.svg`. Leave the five other cards exactly as they are. Add your own
tests in `tests/unit/card.test.mjs`.

Start from `reference/factory-art.svg`, the still picture HANS drew: keep its elements and ids, and add the motion with
CSS inside the file. Follow the storyboard in A2 step by step, and make the end of the loop meet its start. Look at it
at the card's real size, and with reduced motion on. To see the card in the page before FI-1 puts the Factory on the
map, add a place for it on your own computer only; FI-1 adds the real one.
