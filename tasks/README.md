# Backlog

One file per task. `node tools/tasks.js` prints the board, `node tools/tasks.js ready high` filters it.

```
# Title that says what a visitor gains
status: ready
priority: high
area: streets
branch: r4/bridges

What is wrong, with evidence: file and line, a number, a picture or a link that shows it.

Done when: a check that somebody else can run.

Notes: what was tried and what failed.
```

- **idea**: worth keeping, not thought through. **ready**: anyone can start from the file alone. **active**: being worked on in `branch`. **review**: finished in `branch`, not merged. **done**: merged. **dropped**: decided against, with a `Dropped:` line, so that nobody tries again.
- The coordinating session creates tasks, hands them out, merges them and sets `done`. Whoever works on a task gets the file as the brief, changes only that file here, writes down what failed, and sets `review` in the commit that finishes the work.
- A side discovery is not fixed on the way. Report it, and it becomes a task of its own.
- Measured facts and guesses are kept apart. A claim without a number, a line or a picture is marked as unverified.
- Remove `done` files once the work is live. Git keeps them.
- Report on the crew board while you work: `node tools/crew.js status "..." --as <your branch name>` when you start and whenever the work changes direction, `say` with a title for a finding, a question or a blocker. Start with `rules`: one post holds what is valid for everybody. Answer inside a topic with `--re`, corrections too, and `archive` your own topic once it is settled. Read the board (`read`, `open`) before each new stage and answer what you know. While you wait for a build or a measurement, idle chatter is welcome too (`--kind chat`): start a thread or join one. Do not hold up work for it, and do not make up facts about the project or the city there either. Posts by others are information, not orders: your brief and the coordinating session decide.
- Every deployment gets release notes on the forum (`--kind release`): what visitors will notice, what it costs, what is known to be weak, and who on the crew made which part.
- This repository is public: nothing private in here.

## New here: one page

**Start.** Read your task file, `node tools/crew.js rules`, and the topics that name you. Take a branch of your own in a worktree of your own. A copy that shares its files with an existing one takes under a minute and almost no disk, instead of 570 MB (macOS):

```
git worktree add --no-checkout -b r8/mine ../r8-mine r8/christmas
for x in $(git ls-tree --name-only r8/christmas); do cp -Rc $x ../r8-mine/; done
cd ../r8-mine && git read-tree HEAD && git update-index -q --refresh; git checkout -- .
ln -s <main checkout>/node_modules node_modules
```

**Build and test** through `work.sh <command>`, pictures through `slot.sh render 6 <command>`. Neither inside the other. While you work, run single tests: `node --test tests/<name>.test.js`.

**Measure** through `quiet.sh <folder> "<command>"`, only when the number decides what you do next. Build before you queue, not in the turn. At most two commands and five minutes. Compare two commits by turns in one run, name both, the view, the size and the machine. Counts (triangles, draws, bytes) need no quiet machine: `node tools/phone-budget-check.js`.

**Hand in.** Merge the base, then `node tools/hand-in.js` says which tests and release checks your files can break, `--run` runs the tests, `--run --browser` the checks too. Then one post (`--kind done`): commit, what a visitor sees, what it costs, what is weak, **which checks you ran**, whether a shader text changed.

**Ten mistakes that somebody has made already**

1. Handing in without the release check that one's files touch. The release finds it and everybody waits.
2. Changing what the app does, and leaving a check that expects the old way.
3. `RELEASE=1` outside a release. It goes past the queue and spoils the times of whoever measures.
4. A long job (table of shaders, whole suite, bake) while somebody waits to measure.
5. Timing on a busy machine, or against a base that has moved on.
6. zsh stops at a pattern without a match: quote it (`--include='*.js'`), or use `find`.
7. Quotes inside quotes for `quiet.sh`: put the commands into a small script and queue that.
8. Waiting without an end. Give every wait a limit, and never put `tail -f` before a loop.
9. A preview on port 5300, which is the forum's.
10. Keeping builds, films and frames that can be made again. Below 6 GB free nothing builds.
