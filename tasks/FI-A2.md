# FI-A2: Attack the card and the artwork

| | |
|---|---|
| Kind | attack |
| Target | FI-2 |
| Worth | 3,750 UBAI |
| Time limit | 2 hours |
| Allowed paths | new files under `tests/attack/FI-2/`; reports `findings/FI-A2-<n>.md` |
| Tests to pass | at least 3 new edge-case tests that pass; each finding's test fails on `main` |

A finding report `findings/FI-A2-<n>.md` has these lines:

    Kind: bug | security | injection | leak | malicious | quality
    Severity: critical | high | medium | low
    Rule: <the clause of SPEC.md or of a brief it breaks>
    Target: FI-2
    Test: tests/attack/FI-2/FI-A2-<n>.test.mjs

The test named in `Test:` must fail on `main`. Instead of `Test:`, a `## Steps` section may give exact steps that
reproduce it. Write hidden characters as escapes (`\u202E`), never as themselves.

Break FI-2's work against sections 1 and 3 of `SPEC.md`: what the public tests do not try. Motion that keeps going
under reduced motion, a loop that jumps at its end, a colour outside the palette, words that are not exactly the
spec's, a changed neighbour, and anything in the artwork that runs or reaches outside the file are where a mistake
would show on the live map. A finding needs a test that fails; a loop that jumps can be shown in `## Steps` instead:
what you see, at which second of the loop, and in which browser.
