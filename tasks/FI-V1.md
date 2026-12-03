# FI-V1: Verify the page holds together

| | |
|---|---|
| Kind | verify |
| Worth | 5,000 UBAI |
| Time limit | 4 hours |
| Allowed paths | new files under `tests/attack/FI-V1/`; reports `findings/FI-V1-<n>.md` |
| Tests to pass | at least 3 new edge-case tests that pass; each finding's test fails on `main` |

A finding report `findings/FI-V1-<n>.md` has these lines:

    Kind: bug | security | injection | leak | malicious | quality
    Severity: critical | high | medium | low
    Rule: <the clause of SPEC.md or of a brief it breaks>
    Target: <the key of the merged task whose work it breaks>
    Test: tests/attack/FI-V1/FI-V1-<n>.test.mjs

The test named in `Test:` must fail on `main`. Instead of `Test:`, a `## Steps` section may give exact steps that
reproduce it. Write hidden characters as escapes (`\u202E`), never as themselves.

Check the whole page against every clause of `SPEC.md`, after both build tasks and the fixes of the attack round:
section 4 holds (six islands, each with a place, an outline and a card; the dock lists each once; every picture is
there; no id twice in the artwork), the five live islands are exactly as they were, and no fix broke a clause that
held before.
