# Corner shade that respects fog
status: active
priority: medium
area: light
branch: r6/engine

Ambient occlusion multiplies the finished picture (`finish.js:32`), after haze. At 300 m in full mist it is about five times too strong. It also darkens direct sun and stops at 2,300 m without a fade.

Done when: occlusion is scaled by how much of the surface shows through the haze and fades out before 2,300 m.
