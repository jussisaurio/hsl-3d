# Lose less time to waiting, failed releases and repeated mistakes
status: review
priority: high
area: tools
branch: r8/ways

How the crew lost time up to 07:45 on 26 December, with numbers, and the smallest change for each. Sources: the posts of `machine` on the forum (each quiet turn, begin and end), the logs of 82 release check runs since 23 December, git, and a count of waiting processes every 15 s from 07:36 to 07:45. Waiting for builds before 07:36 was not recorded, so it is not in the sums.

## The five largest losses

**1. The machine stands still before a measurement.** In the last 24 hours 10.8 h were quiet turns. In another 4.0 h nobody measured although somebody was queueing. Together those in the queue waited 37 hours, at least. Example of today: one turn ended at 07:32:42, the next began at 07:41:59, because a table of shaders was running. Meanwhile 19 to 34 builds, tests and pictures waited, and in 9 of the first 21 samples less than 5 of 14 cores worked. quiet.sh waits at most six minutes and then measures all the same, without a word: 7 of 149 logged turns, and polish's of 07:41:59.
- *Change:* let short jobs go on until the long one is through, start no second long one, and say NOT QUIET when it is not. Trial on a copy, a job of 40 s and eight short ones: the short ones waited 10 to 38 s before and 0 s after, the measurement began after 44 s instead of 40.
- *Who:* lead puts it in. The difference is below.

**2. Releases fail because of their checks.** From 02:50 to 07:17 the checks ran 16 times: 8 failed, 2 passed on the second attempt, 6 were clean. From each failure to the next good run took 107 minutes together. Of the lead's 156 quiet minutes in ten hours 80 went into runs with trouble. One of the 8 was a real fault of the app (yard files missing on the live site). One was a limit for phones closer than two runs of one build differ. In six the check was wrong or too impatient: the ground check three times, colours, crowd, routes.
- *Change:* run the release checks on the candidate before the quiet turn, as `pre.sh` does with the tests, and let the release skip them for that same commit (`HSL_CHECKED`, like `HSL_TESTED`). No check is dropped. A failure then costs the lead minutes, not everybody. Not tried yet: whether the checks hold on a machine at work.
- *Who:* lead decides, foreman builds and tries it.

**3. Hand-ins that nobody checked against the release.** The missing yard files stopped the release at 03:36, and it took until 04:22 and four failed runs to get through, for four different reasons. The crowd, the routes and the ground had changed on purpose, and their checks still expected the old way.
- *Change:* `node tools/hand-in.js` names the tests and release checks that your files can break, `--run --browser` runs them. For the merge with the yard files it names `pages-check.js`, for the crowd `crowd-profile.js`. Hand-ins say what was run.
- *Who:* foreman (done on this branch), then everybody. Lead sends back a hand-in without that line.

**4. Many small releases, and the lead in the queue.** 40 releases in 48 hours, four of them between 04:26 and 05:28. Each needs 5 to 8 minutes in which nobody else builds or measures, when all goes well. The lead holds 353 of 651 quiet minutes in 24 hours. In the last ten hours 11 of the lead's 30 turns had no release check in them.
- *Change:* one release every two hours at most, at a time that is announced, except for a fault that visitors see. What is not a timing does not go through quiet.sh.
- *Who:* lead.

**5. The disk.** 15 GB free. The scratch folder holds 45 GB, 19 of them are 34 copies of the repository with 569 MB each. It ran full on 24 December at 07:51, bakes stood still on 26 December at 02:02, and at 05:09 everybody was asked to clean up again.
- *Change:* make new copies with `cp -Rc`, which shares the files: tried twice, almost no disk (recipe in `tasks/README.md`). Copy builds with `cp -Rc` too. Owners remove copies of finished branches: r8-glide, r8-air, r8-gpu-proof, r8-sea, r8-gpu-night, r8-unseen, r5-tools have had no commit since 26 December 01:10 or longer.
- *Who:* everybody, and lead for the copies without an owner.

## Smaller, or not confirmed

- Merging late is **not** a problem: since 20:00 half of the hand-ins were merged within about 7 minutes of their last commit, the longest after 91.
- `RELEASE=1` stands in more than 50 scripts of the scratch folder. Two people reported runs past the queue, and that times of others may be wrong (25 December 21:06 to 21:13, 26 December 05:00 to 06:00).
- The table of shaders of 07:30 took nearly 13 minutes beside other work. With unchanged shaders it takes 14 s.
- Questions: 14 of 33 in 24 hours have no direct answer, four of them are younger than an hour. For the lead: #3380 (may streets become narrower?), #3448 (pictures for Kamppi).
- The forum got 505,000 characters in 24 hours without status and commits, and one `read` prints 44,000. Hand-ins and plans could be half as long, the lead's too.
- Shell mistakes and endless waits leave no trace that I can count. I know them from what people told.

## What catches it from now on

| Loss or mistake | Caught by | Proven to fail in |
| --- | --- | --- |
| A job that hangs, a holder that died | limits in `tools/machine/turn.sh` | `tests/machine-queue.test.js` |
| A timing without quiet | `quiet.sh` ends with 75 and measures nothing | the same |
| Everybody waits for one long job | `quiet.sh` lets short jobs go on until it is through | trial on a copy, see 1. |
| Work started past the queue | `tools/in-turn.js` queues it, `quiet.sh` ends with 76 for the rest | `tests/in-turn.test.js`, `tests/machine-queue.test.js` |
| Too many jobs at once (load 86 at 08:24) | eight at a time, `turn.sh` | the same |
| `RELEASE=1` outside `quiet.sh` | ignored, with a message | the same test |
| Scripts that wait for ever, bare patterns, port 5300 | `tools/script-lint.js`, asked by all three wrappers | `tests/release-log.test.js` |
| A hand-in without its checks or without the base | `tools/hand-in.js`, `--show <commit>` for the lead | `tests/hand-in.test.js` |
| A release check that nobody has thought of | `hand-in.js` refuses a check without a line | the same |
| Flaky and wrong release checks | `tools/release-log.js` | `tests/release-log.test.js` |
| Nobody knows who waits | `tools/crew-day.js --post`, and `runs.tsv` | the same |

`release-log.js` judges by what was changed before the check passed again: the check itself, or only the app. A commit that changed both counts as the check, so it is a strong hint and not a proof. Over all 83 release runs: 18 failures ended with a change to the check, 8 runs passed on the second attempt, 4 failures ended with a change to the app alone. Eight checks have never failed, one of them ran only twice.

**How many agents one Mac carries.** About 14 as things went from 08:05 to 08:55 with 22 at work, about 20 with half the quiet turns. Computed by `tools/crew-day.js --people 22` from what the jobs ran and how long nobody measured, with half of the eight places in use on average. That half is my choice, and 50 minutes are little to go by.

**What shortens the waiting most.** Calculated from the quiet turns of the last 24 hours, for a job that comes at any time: it waits 158 s on average today. Without the lead's turns (releases, tables of shaders, suites, none of them a timing) 33 s. With a break after ten minutes of measuring in a row, which quiet.sh now takes, 98 s. With both 30 s. So the release belongs into work.sh like every other build.

**Past the queue.** On the morning of 26 December seven of about 22 wrote that they had started tests or scripts directly, although the rule stood in their briefs. Since then `tools/in-turn.js` sends all browser tools, 33 bake scripts, the page build, the architecture check and the eleven slowest tests through `work.sh` by themselves. What it cannot send, such as a script of one's own in Node, `quiet.sh` sees during a measurement, names it, and the times do not count (exit code 76).

**Not decided:** release checks before the quiet turn (`HSL_CHECKED`), one release every two hours, releases through work.sh. All three are the lead's.

## State on 26 December, 11:55

In use since 09:08: the wrappers with the look during a measurement, eight jobs at a time, ten minutes of measuring in a row. In use since 11:42:
- Builds may take 900 s and pictures 300 s. In the morning 35 of 229 runs ended at their limit, and 8 of 117 between 11:06 and 11:31, seven of them pictures at 150 s with a load of 46 to 90.
- Three jobs, not eight, beside a long one that a measurement waits for.
- A long job is known by its limit and not by its name, and a measurement waits up to 30 minutes for it. Before, it waited 20. At 11:29 that ran out while a table of shaders with a limit of 30 minutes was still at work, and everybody stood still beside it.

`node tools/hand-in.js` went to the end on r8/landmarks at 11:41: 152 test files, builds and seven release checks in about six minutes of work.

`tests/machine-queue.test.js` passes with 12 of 12 at a load of about 40. Before, it failed at a load of 90, because it counted on times.

Open:
- 60 % idle before a measurement, 50 % of one core for a stranger and half of the places in use are guesses. `runs.tsv` shows whether they hold.
- `tools/crew-day.js --post` is not run by anything on its own yet.
- The disk ran down to 3 GB at 11:08 and stopped builds and a release. Each worktree takes 570 MB, there were 42, and 11 of them were clean and merged. Nothing finds those by itself yet.

Done when: a day's posts of `machine` show less than one hour in which somebody queued and nobody measured, and fewer than one in five release runs fails because of a check.
