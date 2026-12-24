# No page error with reduced motion
status: review
priority: medium
area: input
branch: r6/engine

`node tools/long-frames.js --night --cold --still --scenes=open` at commit ed1bfe36 printed "Reduce of empty array with no initial value", in a page that asked for reduced motion from the start (seen once by `day-switch`, no stack kept). It may come from the tool: its own summary reduces a list of frames. No unguarded `reduce` was found in the start of the app by reading.

Done when: a cold visit with reduced motion by day and by night is shown to run without a page error, or the fault is fixed.

Done (engine, r6/engine). It was not the tool. On a first visit, or the first after new shaders, `hslTitle` in the script of index.html looked for the last of the title's animations. With reduced motion there are none, `reduce` threw, and since the error left the frame loop before it asked for the next frame, the map stopped behind the title for good. Reading the start of the app did not find it because the script stands in index.html, and no test met it because the title is left out for `navigator.webdriver`.

Shown with a cold Chrome that asks for reduced motion and does not say it is automated. Before: page error by day on desktop and phone, title still up after 12 s, the button for the light cannot be pressed. After: day and night, desktop and phone, no page error, the map opens and runs. `tests/title.test.js` runs the script of the page and fails without the fix.

What is left: any error in one frame still ends the frame loop (`presentation/map-loop.js` asks for the next frame after drawing).
