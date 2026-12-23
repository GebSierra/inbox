# The owner's corrections, written as rules

Every correction the owner made during the Colossae build, quoted from their own messages, sorted by category. **T** = enforced by a test, **V** = enforced by the book validator, **R** = a review item.

## Method
| Rule | Owner's words | Check |
|---|---|---|
| Verses sit on objects *inside* the room, not in front of it | "I don't memorize the five verses in front of the stall... I memorize the five verses in the stall" | T: markers rest on objects |
| Order: 1 near-left, 2 far-left, 3 far-right, 4 near-right, 5 centre | "I start in the bottom left then move up the left hand side" | T: clockwise on screen |
| The 5th spot sits at the centre of the square, not on an object | "don't put the 5th one on a crate put it in the center of the square of markers" | T: centre inside the square |
| Rooms run clockwise: entrance-left first, up the left, down the right | the owner's chapter 1 sketch | V and R |
| **A chapter's first five verses sit literally under its entrance gate**, never in the first room past it. Then every later room moves up one place | "When we say that five versus should be underneath the gate, I really mean they should be underneath the entrance. Like literally underneath the gate, not in the first room after the gate" (Galatians, 2026-12-10; same fix as James instruction #43) | R: check room 1 of every district in the plan and in town |
| **Rooms are parts of one real structure, laid out the way that place really is.** A tent's rooms are sections of one tent divided by curtains; a house's rooms open off one courtyard under one roof; a city gate court's rooms are bays built against the wall. Never a row of separate boxes with a place name on them. Render it and look from each standing spot before showing the owner | "the tent is not laid out like a tent; it looks like separate rooms. And other things in this category of error" / "what is a wall stair?" (Galatians, 2026-12-11) | R: screenshot every stop |
| **Links that need background knowledge must not decide a room's structure or architecture.** Choose places and their shape from what fits the setting and the walk; a clever tie to a story outside the text (Paul's basket over the wall) does not justify a building | "the connection to Paul there, requires background knowledge. It's not immediately connected to the text. I don't think connections like that should dictate the structure or architecture of the verses" (Galatians, 2026-12-11) | R |
| **Show only as many spots as the room has verses.** A one-verse room has one spot | (Galatians: 4:31 on the way out of the exit gate) | R |
| Gates and wells can be rooms; not every spot needs a distinct object | "Its ok that not all 5 sublocations have a distinct object" | — |
| Rote first: 10–20 readings before using locations | "say each verse 10-20 times" | R (tutorial) |
| Learners make their own images; show examples only for the first verse or two | "encouraging people to create images for themselves" | R |
| ESV text | "We will use the ESV" | V |
| Keep the rooms the owner placed; remove the least interesting extras | "remove two stalls... keep the pomegranate stall" | R |

## UI
| Rule | Owner's words | Check |
|---|---|---|
| No permanent status box | "Can you remove that middle tool tip" | R |
| Chapter card on entering a district, gone after about 5 s | "something flashes briefly saying what chapter... goes away after 5 seconds" | R |
| Room-name card on first entering a room, about 5 s | "a 5-second label indicate what that area is" | R |
| Room banners show the room's name plus its verse range | "This label above each location should show the name of that specific room" | R |
| Banners must not cover statue faces | "the labels above the statue need to be raised higher" | R |
| Verse numbers off by default; toggle in the "i" panel | "turn off the individual verse numbers by default" | R |
| A markers toggle, also in the "i" panel; the "i" button not faded | "merge the 'verse numbers' and 'markers' toggle into that I button" | R |
| Markers show for 5 s on first entering a room | "make those markers visible for 5 seconds" | R |
| No blank signs above stalls | "remove the empty square signs above each stall" | R |
| The controls hint shows only until the learner moves | "only show that at the beginning" | R |
| Credits behind a subtle "i" | "only have a little i button somewhere subtle" | R |
| Loading screen | "Can you add a loading screen?" | T: load time |
| Full-screen button | "add a full screen button option" | R |
| The tutorial skip button must work | "the skip tutorial button doesn't seem to work" | R |
| Tutorial: show, don't tell (flyover with chapter labels, squares lighting 1–5 at the gate and a stall) | "instead of just saying that, just kind of show it to them" | R |
| Tutorial has two stages: a quick tour, then optional "More tips" | "make that an optional second part" | R |
| **On screen, say "location-triggered memory (LTM)", never "memory palace".** Opening screen of every LTM: "A walkable town for memorizing <book>" (or hill town, hillside, road…), then "Using location-triggered memory (LTM)". "Method of loci" appears only in Settings, About the method | "all of the introductory screens Say "Memory Palace" that sounds pseudo-sciencey" (2026-12-23) | R |
| Spelling: "practice" | "spell practice with a c" | R |

## Visuals
| Rule | Owner's words | Check |
|---|---|---|
| Rooms are built to an owner-approved reference image | "Here is what your rooms will be judged against" | critic |
| Goods sit inside crates and baskets, not floating or bulging | "the fruit is not in the crate", "fruit bulging out the sides" | T: markers rest on objects, plus R |
| Each stall is distinct (the fig stall is all figs) | "I'd like all those baskets to be filled with figs" | R |
| A well is an open dark shaft down to water | "It should look like it is a dark hole going down to some water" | R |
| Fish hang over the dock, not the water | "the fish are hanging out over the water" | T |
| Statues are realistic: shape first, folds, marble, darker creases | the owner's statue guide | critic |
| The owner's taste beats the critic (game-ready stalls kept) | "I think they all look good" | R |
| Greek oikos and agora layouts are research inputs | "looking into the layout of a oikos house as well as using greek agoras" | `docs/LAYOUT_RESEARCH.md` |

## Navigation
| Rule | Owner's words | Check |
|---|---|---|
| Double-tap to travel | "navigate also by double clicking" | R |
| Bird's-eye view with flight controls, roofs kept on, chapter labels, a visible bird | "bird's eye view, and have bird navigation controls" | R |
| Walking slower, with no walking through objects | "moves a little too fast and through too many objects" | R |
| A visible path between every district | "is there a path from chapter 2 to chapter 3?" | T: routes clear |
| The tutorial camera glides between steps without resetting | "something is resetting the camera view between every tutorial step" | R |
| Check the walk path from first person; nothing blocks the way | "walk through the path... make sure nothing is blocking" | T |
| Next walks the path: the camera follows the trail at a walking pace, looking ahead, then turns to face the room, so you always know where you are | "you kind of stay on the path… and you see kind of where you're at in relation to the room right before you" | R; som-ltm `world/after.js` builds the walk from `TRAIL` |

## Performance and workflow
| Rule | Owner's words | Check |
|---|---|---|
| Works well on mobile | "Please make sure it works well on mobile" | T: phone load and fps |
| Push in batches (GitHub Pages → Cloudflare) | "I don't know if we want to push things out in batches" | R |
| Give the clickable link with every update | "each time you publish an update, give me the link" | R |
| Never lose an instruction; keep a running list | "Don't lose any instructions i've given you" | R |
| Use cheaper sub-agents where appropriate | "use subagents like sonnet 5.5 and haiku 5.5 to save credits" | R |
| Walk-throughs only occasionally | "You don't have to walk through every single time" | R |
| Keep a lessons file | "keep an md file... of the lessons you learned" | R |
| **Library first.** Before making any object, search the shared library (`ltm-engine/objects/*.js`, or the library page) for one that fits; reuse it, or upgrade it in place, before building a new one | "check the library before making new things" | R |
| **New objects go to the library.** Anything new worth reusing is written into the shared library (`ltm-engine/objects/<project>.js`, listed in `library/town.json`), not into a town's own world files. Only one-off scenery tied to a single place stays in the town | "anything new you create that's worth reusing is added to the library automatically" | R |
