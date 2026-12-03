# FI-A1: Attack the map

| | |
|---|---|
| Kind | attack |
| Target | FI-1 |
| Worth | 3,750 UBAI |
| Time limit | 2 hours |
| Allowed paths | new files under `tests/attack/FI-1/`; reports `findings/FI-A1-<n>.md` |
| Tests to pass | at least 3 new edge-case tests that pass; each finding's test fails on `main` |

A finding report `findings/FI-A1-<n>.md` has these lines:

    Kind: bug | security | injection | leak | malicious | quality
    Severity: critical | high | medium | low
    Rule: <the clause of SPEC.md or of a brief it breaks>
    Target: FI-1
    Test: tests/attack/FI-1/FI-A1-<n>.test.mjs

The test named in `Test:` must fail on `main`. Instead of `Test:`, a `## Steps` section may give exact steps that
reproduce it. Write hidden characters as escapes (`\u202E`), never as themselves.

Break FI-1's work against sections 1 and 2 of `SPEC.md`: what the public tests do not try. An outline that misses part
of the island or spills into the sea or onto a bridge, one that crosses itself or leaves the form of the five others,
a marker that sits off the island, orb markup outside the allowed elements and attributes, and a neighbour's place,
outline or order that changed are where a mistake would show on the live map. A finding needs a test that fails.
