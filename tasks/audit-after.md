# The audit again, after the work
status: review
priority: high
area: process
branch: r8/audit

Jussi asked for a technical audit of 152 items before the work, and for the same tests again after it, with numbers before and after and comparison pictures. The audit is in `audits/2026-12-24/` (subject d2bf1d9f). Since then about thirty branches have gone live.

Done when: `audits/2026-12-25/README.md` says for each item that existed as a fault or a limit whether it is solved, better, unchanged or worse, with the evidence and the commit, and closes the 15 that were unverified as far as this machine allows. The measured tests of `runtime.md` are repeated in the same way (same views, window, recording, clock) and stand in one table, before beside after, with noise. At least eight pairs of pictures from d2bf1d9f and now, as Markdown images of modest size (under 250 KB each, 2 MB in all) in the same folder. A page at the top in plain words: what a visitor gains, what it costs, what is still weak. Honest where something got worse.

Notes: reading and calculating first, it needs no graphics card. The measured part last, on the commit that goes live around 6:00, in few quiet runs. The repository is public: nothing private. No em dashes, short sentences.

Handed in on 25 December: `audits/2026-12-25/README.md` and `checklist.md`, measured on a4da35bc. What failed or is missing:

- The sea, the harbour at night from the air and the view from the air got 23 to 63 % dearer. The zoom from the street up to the air stops once for more than a tenth of a second, in both runs. Causes not found here.
- The table for picture size is missing. It waits in the quiet queue, with a second run of coast and aerial view, and the tests of shimmer, markings and stopping on a4da35bc. Until then these three stand with numbers from 30b26eac.
- A first run of those three tests on a4da35bc was thrown away: the computer was busy and the app had lowered its quality to 0.55.
- 12 of 149 items and 2 of 17 metrics stay unverified, see `checklist.md`. Occlusion culling and overdraw are with r8/unseen.
- Many rows for faults that were absent on 24 December rest on reading the source again, not on a new measurement. The row says so.
- No phone, no older computer and no screen above 60 Hz was measured.
