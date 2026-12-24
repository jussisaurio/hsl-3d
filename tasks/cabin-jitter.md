# Steady cabins on suburban trains
status: active
branch: r5/transit
priority: medium
area: rides

Vehicle shaders form world positions and then multiply by the view matrix (`vehicles.js:334,352`), so large numbers cancel in 32 bits. Calculated error 0.6 m from the eye: 0.03 px at Central Station, 0.6 at Itakeskus, 1.8 (at most 5) at Kerava and Kirkkonummi.

Done when: positions are relative to the eye before they reach the shader and the same calculation gives under 0.1 px everywhere.
