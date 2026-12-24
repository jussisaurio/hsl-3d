# Steady cabins on suburban trains
status: review
branch: r5/transit
priority: medium
area: rides

Vehicle shaders form world positions and then multiply by the view matrix (`vehicles.js:334,352`), so large numbers cancel in 32 bits. Calculated error 0.6 m from the eye: 0.03 px at Central Station, 0.6 at Itakeskus, 1.8 (at most 5) at Kerava and Kirkkonummi.

Done when: positions are relative to the eye before they reach the shader and the same calculation gives under 0.1 px everywhere.

Notes: - Fleet transforms count from a corner near the eye (`nearCorner` in `fleet-buffers.js`, steps of 64 m) and the meshes stand on that corner. The vertex shader goes by way of `modelViewMatrix`, so only small numbers meet. Metro trains do the same.
- The same calculation, largest error in pixels 0.6 m from the eye, before and now: Central Station .085 and .010, Pasila .68 and .008, Itakeskus 1.9 and .009, airport 3.2 and .008, Kerava 6.2 and .010, Kirkkonummi 5.8 and .008.
- This is calculated in 32 bits on the processor. No film of a ride in Kerava was compared.
- Failed: placing the corner at the start of `draw` leaves out a batch that is created during the draw, which would stand kilometres away for one frame. It is set in the last loop.
- Ground shadow cards under distant vehicles still use world positions.
