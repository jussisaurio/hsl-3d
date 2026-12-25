# The audit again, after the work
status: active
priority: high
area: process
branch: r8/audit

Jussi asked for a technical audit of 152 items before the work, and for the same tests again after it, with numbers before and after and comparison pictures. The audit is in `audits/2026-12-24/` (subject d2bf1d9f). Since then about thirty branches have gone live.

Done when: `audits/2026-12-25/README.md` says for each item that existed as a fault or a limit whether it is solved, better, unchanged or worse, with the evidence and the commit, and closes the 15 that were unverified as far as this machine allows. The measured tests of `runtime.md` are repeated in the same way (same views, window, recording, clock) and stand in one table, before beside after, with noise. At least eight pairs of pictures from d2bf1d9f and now, as Markdown images of modest size (under 250 KB each, 2 MB in all) in the same folder. A page at the top in plain words: what a visitor gains, what it costs, what is still weak. Honest where something got worse.

Notes: reading and calculating first, it needs no graphics card. The measured part last, on the commit that goes live around 6:00, in few quiet runs. The repository is public: nothing private. No em dashes, short sentences.
