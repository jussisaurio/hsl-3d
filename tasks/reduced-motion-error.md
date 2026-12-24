# No page error with reduced motion
status: active
priority: medium
area: input
branch: r6/engine

`node tools/long-frames.js --night --cold --still --scenes=open` at commit ed1bfe36 printed "Reduce of empty array with no initial value", in a page that asked for reduced motion from the start (seen once by `day-switch`, no stack kept). It may come from the tool: its own summary reduces a list of frames. No unguarded `reduce` was found in the start of the app by reading.

Done when: a cold visit with reduced motion by day and by night is shown to run without a page error, or the fault is fixed.
