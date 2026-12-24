# Ploughed snow in the light of the street, and cars that stay solid
status: active
priority: medium
area: streets
branch: r8/banks

Two small things from the pictures of the release of 25 December, 02:00 (street at night in snow, `shots/front/n1.jpg`):

1. The ploughed bank beside the tram track is flat grey while the snow around it glows in the lamp light, its edge is a row of streaks like dry grass, and it covers half of a painted 30. Real ploughs leave the lane free and pile at the kerb or between track and lane where there is room.
2. A simulated car fades to a pattern of holes when somebody walks past within 45 cm (`clearance * 3` in `simulation/traffic-motion.js`). A car that stands at a crossing must stay solid. Fading is only for a real tram or bus that arrives inside a simulated car.

Done when: pictures of three streets at night and one by day in snow show banks lit like the ground beside them, with soft edges, no bank on a painted sign or crossing; and a car at a crossing with people around stays solid in a test and in a picture. No time added to the street view.
