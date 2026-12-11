# Owner instructions log (Galatians LTM)

Every instruction from the owner, quoted, in the order it arrived.

| # | Date | Owner's words | Status |
|---|---|---|---|
| 1 | 2026-12-10 | "We're going to build a new LTM for galatians. Give me 3 different layout ideas for a town. Make sure it follows our rules." | Done: three ideas sketched (ring town, two mountains, Paul's road) |
| 2 | 2026-12-10 | "I like the Paul's Road idea, except I can't imagine how the Damascus Gate would hold 5 rooms in a natural way, and how Abraham's Well would hold 6 rooms, or two tents would hold 7 rooms. Can you flesh out how that might happen?" | Done: each stop is a walled court with its rooms around it |
| 3 | 2026-12-10 | "lay out all six chapters with each room, like you did, so I can show it to a friend to get their feedback on your suggestion." | Done: layout doc https://claude.ai/artifact/U5rk1SHYXU9EbMsNTUgtEL |
| 4 | 2026-12-10 | "I need it to be very visual. I don't really care about the objects yet." / "finish the document you were making with suggested objects and the verse link" | Done: bird's-eye drawing per court |
| 5 | 2026-12-10 | "Can you remove the objects and verse link for now and put that into a separate document? I just want the layout for now." | Done: objects doc https://claude.ai/artifact/Rra5VaZzMCqcv3s323ju6v |
| 6 | 2026-12-10 | "run that through a blind critic test until it reaches a 6 out of 10. Tell me what changes it does." | Done: 5.5 → 5.8 → 6.0 |
| 7 | 2026-12-10 | "Rate only (1) whether the overall flow makes logical sense, (2) whether a person could walk through it naturally in a 3D world, and (3) whether that flow would help them memorize the content… now do the test until reaches an 8/10" | Partly: peaked at 7.97, then plateaued at 7.3–8.0 (critic noise). Open option: one fixed slot pattern for all courts |
| 8 | 2026-12-10 | "start building a working prototype. We may change it still but having it in 3D Even just a basic basic prototype will help" | Done: `index.html` here (standalone three.js, not yet on ltm-engine) |
| 9 | 2026-12-10 | "Let's put a link on the grace and gladness website on the memory page" | Done: graceandgladness.com/memory/galatians/ |
| 10 | 2026-12-10 | "make sure you have push access" / "I approve access for you to push to the normal repo." | Done: this folder pushed to inbox |
| 11 | 2026-12-10 | "One issue I already see with three model is that the gate for versus 1 through 5 isn't at the gate. It's in a room. That was the same as she with James that we had to fix. The first five verses weren't underneath the gate. This seems to be it continual issue and I'd like it not to happen again. When we say that five versus should be underneath the gate, I really mean they should be underneath the entrance. Like literally underneath the gate, not in the first room after the gate" | Done: room 1 of every court now stands under its entrance gate, seen from the road; later rooms moved up one place, leaving the last slot by the exit empty. Rule added to `ltm-engine/docs/RULES.md` (Method). Layout doc still shows the old placement: to redraw |
| 12 | 2026-12-10 | "for this working prototype, can you make sure the birds have you navigation controls work? I'm used to being able to \"fly\" around (like in the other memory palaces) with my fingers" | Done: in bird's eye, one finger drags to fly, pinch or scroll changes height, two-finger twist turns, double-tap lands at the nearest room |
| 13 | 2026-12-10 | "for this first prototype just have them kind of automatically enter the bird's eye view for the ease of showing" | Done: the prototype opens in bird's eye above the first court; Next walks to the first room |
