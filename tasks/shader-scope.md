# See what a shader costs without a quiet machine
status: active
priority: high
area: performance
branch: r6/shaders

One small function in the distant windows (`distantRoom` in `facade-engine.js`, five lines that run at night only) made the rooftops 30 % slower by day, 6.90 to 8.97 ms. It took six builds and an hour in the queue to find. Such steps come from the compiler: registers, spills, branches it flattens. Xcode is on this machine, so the translated Metal source of each program can be compiled and its registers, instructions and spills read off.

Done when: one command prints for each program and variant what the compiler made of it and what changed against another commit, the numbers explain the known step above, a check fails when a program crosses such a step, and `tasks/facade-time.md` is reached with its help.
