# Colossae LTM

A walkable town for memorizing Colossians, using location-triggered memory (LTM).

**Open it:** https://gebsierra.github.io/inbox/colossae-ltm/

All 95 verses have a spot of their own. Each chapter is a district, and each room holds up to five verses.

| Chapter | District | Verses |
| --- | --- | --- |
| 1 | The Market | 29 |
| 2 | The Temple Courtyard | 23 |
| 3 | The Family House | 25 |
| 4 | The Bridge & Road | 18 |

In every room the verses run in the same order as you face it: 1 near-left, 2 far-left, 3 far-right, 4 near-right, 5 centre.

## Ways to use it
Verse by verse, Big ideas, Test yourself and Free roam. The text can be ESV or BSB (in Settings).

## Working on it
- `INSTRUCTIONS.md`: every instruction from the owner, with its status. Read it first, and add new ones as they arrive.
- `books/colossians.json`: which object stands at which verse.
- `world/`: the town itself. Shared code and the object library are in `../ltm-engine/`.
- Start with `../ltm-engine/HANDOFF.md`, `../ltm-engine/docs/METHOD.md` and `../ltm-engine/docs/RULES.md`.
- Check every change with `node ltm-engine/tests/fast.mjs all`.

**Wording:** on screen, say "location-triggered memory (LTM)", never "memory palace". See `../ltm-engine/docs/RULES.md`.
