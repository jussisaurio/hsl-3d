# People step aside for the visitor and for each other
status: review
priority: high
area: people
branch: r8/make-way

Below ground, on platforms and in the great hall everybody follows the clock on a fixed way, and walked through the visitor and through each other. Only the walkers of the streets made room (`steer` in `simulation/walk-cycle.js`), and those who wait at a stop did not.

Counted in Node with the 36 people of the passages at Rautatientori, a visitor who walks the ring, the cross passage and the arm for 53 minutes: 174 times somebody came nearer than 0.45 m to him at 1.7 m/s, down to 0.01 m, and in 2,423 of 95,082 pictures two people near him stood in one place.

Done when: nobody near the visitor is walked through, on stairs and escalators everybody keeps his place, and whoever is farther away stays a function of the clock alone. `node --test tests/make-way.test.js`.

## Built

`simulation/make-way.js`, after everybody has been put where the clock wants him:

- Within 6.6 m of the visitor each has an offset from his place. It grows from 3 to 6 m before the two meet, the faster the earlier, and fades to nothing afterwards. Beyond that there is nothing to work out and nothing to remember.
- To the right, or to the left if a wall is there. The floor and the ceiling of the room say where there is room (`domain/indoors.js`), at a stop the furniture, the shelter and the kerb.
- Two who meet near him pass each other on the right. Whoever stands lets the other go round, but steps aside for the visitor.
- They look at who comes for about two seconds, when he is near.
- On an escalator, on stairs, in a train and before its door they keep their place and only look.

## Measured

The same walk with it: nobody nearer than 0.55 m, at 5 m/s too, and two in one place in 30 of 95,082 pictures. 0.003 to 0.009 ms a picture in the mean, 0.011 to 0.049 in the dearest hundredth, in Node on an M4 Pro that was busy. Not measured on a phone. Nothing more on the card.

## Left

- On stairs and escalators one can still walk through somebody, because they keep their place.
- Beyond 6.6 m two people can still go through each other.
- Passengers in trams and on the ferry are not part of it.
- Not looked at in the app: the meetings are counted in Node, a film of them was not finished when this was handed in.
- In 5 of 95,082 pictures somebody stood off the floor of the room. Not looked into.

Dropped on 26 December 2026, when the work was wrapped up: four people each in the corridors at Helsingin yliopisto and Sörnäinen. They would need the side of each corridor open to its escalators, and a round like those of `simulation/tunnel-folk.js`.
