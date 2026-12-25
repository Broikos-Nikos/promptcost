# The audits

Commit messages cite identifiers like `PCON-F1`. This is what they refer to.

No perspective pass has been run against this project: none of the lenses the
audit lists in this workspace are named after. The findings here were produced
by two other things: a class swept from another project, and a method borrowed
from outside.

**15 findings, 15 closed, 0 open**, across one sweep and one borrowed method
campaign.

Held to the workspace queue this project is built from by
`tools/check-audit-status.mjs`, which fails if a row here says anything the
queue does not.

## `self`, swept from elsewhere (not an audit pass)

Not a perspective and not an agent. Findings raised against this project while
a class found somewhere else in the workspace was being swept across all eight,
kept here because commit messages cite them like any other.

13 findings, 13 closed.

| id | severity | status | finding |
|---|---|---|---|
| `PHDR-F1` | low | fixed, tick 260 | The audit list opened by saying no audit pass had been run against this project, above the section recording the borrowed method campaign of 22 December. No auditor pass has been run here, which is the one part of that sentence that was still true. The header now says what produced the findings, and counts those. Found by the auditor on `evalkit` and `gatewaylab` and swept: four audit lists carried the sentence and no other one does. |
| `PCAP-F1` | medium | fixed, tick 226 | capture.mjs hands the committed GIF to ffmpeg, and never asks whether ffmpeg is installed |
| `PCON-F1` | medium | fixed, tick 176 | The grain select is bounded at 1.35:1 and the range inputs have no boundary of their own |
| `PFOLD-F1` | medium | fixed, tick 230 | The picture the page is built on is below the fold at both widths |
| `PGRP-F1` | medium | fixed, tick 182 | serve.mjs kills a process group the spawn never creates, so cleanup off Windows leaves the server running |
| `PTBL-F1` | medium | fixed, tick 198 | The price table is 10 pixels wider than its column at 320 and nothing in this project looks below 390 |
| `PPOS-F1` | medium | fixed, tick 146 | The opening document and the label under it are chosen by position in the documents array |
| `PPRO-F1` | medium | fixed, tick 181 | The claims header says every phrase is counted and the first half compares the count to zero |
| `PLEG-F1` | medium | fixed, tick 197 | The legend is a second hand written copy of the scale the cells are painted from, in CSS, and nothing compares them |
| `PGIF-F1` | low | fixed, tick 234 | The loop runs 8.76 seconds, above the five and a half tokenlab settled on |
| `PPRE-F1` | low | fixed, tick 165 | npm run verify started a server and handed the same missing browser to every gate in turn |
| `PTAP-F1` | low | fixed, tick 234 | Controls shorter than 24 pixels at a phone width |
| `PFF-F1` | low | fixed, tick 226 | npm run capture resolves ffmpeg off PATH and asks for it only after the browser has launched |

## Borrowed method, 2026-12-22: the money held, the colour did not

121 single edits to `src/lib/density.mjs`, run against `npm run check`. **50 caught, 41%.** Where they fell matters more than the rate: **every edit to the cost arithmetic died**, which is the half of this page that makes a claim in currency. The survivors were all in `heat`, `tint` and `TINT_STOPS`.

1 finding, 1 closed.

| id | severity | status | what |
|---|---|---|---|
| `PCMUT-F1` | **medium** | fixed, tick 246 | Nothing held `heat` to being a reading of anything. `check:page` reads every cell's computed colour out of the browser and holds it to `heat()` and `tint()`, which is the right check for whether the page paints what the library says and cannot ask whether the library says anything: make `heat` return a constant and the map goes one flat colour, the legend stays correct because it is painted from the same stops, and that gate still passes because both sides of its comparison move together. `check:heat` asserts what the colour is for instead: it falls strictly across the scale, its ends are 1 and 0, it clamps outside, a region with no tokens is 0 rather than hottest, and the committed documents paint at least a fifth of the ramp. Five breaks, all failing: a constant, an inversion, a removed clamp, a flattened step, and the empty-region guard flipped. |

### The guard needed its own line

Flipping `if (charsPerToken <= 0) return 0` to `return 1` passed the first version of this gate: 1 is inside the ramp, and every other check walks the scale rather than the guard. It paints every empty line the hottest colour on the page, which is the opposite of what it means. A guard is a decision and gets a line of its own.

### The colour stops are not a gap

`TINT_STOPS` survivors are not treated as findings. Which colours the ramp uses is a design decision with no correct answer to hold it to, and the claim a reader relies on, that the legend describes the map, is structural: both are painted from the same array. Mutating a stop changes what you see and makes nothing false. Counting those seven as gaps would have put the rate at 47% and sent the next hour into repainting a legend that already cannot lie.

## Auditor round 6, 2026-12-25: every count disagreed with its own rows

1 finding, 1 closed.

| id | severity | status | finding |
|---|---|---|---|
| `PCNT-F1` | low | fixed, tick 262 | The header said 13 findings, 11 closed, 2 open and the rows under it were 14, 14 closed and none open, and the section counts were out as well. Every count here was prose nobody read: `check-audit-status` matched each row to the queue and never looked at the sentence above them. Found by the auditor across six published lists at once, none of which agreed with itself. The gate computes every count from the rows it stands over now, and fails on a header off by one, a section count off by one, and a row moved between sections. |
