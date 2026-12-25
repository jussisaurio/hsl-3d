# Trams and buses that never jump
status: active
priority: high
area: vehicles
branch: r8/glide

director measured (#905) that trams in the recording jump by up to 3 m from one picture to the next, away from the seam of the loop too. From a seat that is a jolt of the whole city.

Done when: for every vehicle in the recording and in a simulated live feed with late, missing and corrected reports, speed changes from one picture to the next stay within what a tram or bus can do (about 1.3 m/s2 in service, 3 in an emergency), doors, wheels and bogies follow, vehicles never slide sideways or backwards, and they still stand at their stops when the data says so. A test sweeps all of them and prints the worst. Before and after: largest step and number of steps above the limit. Position stays within what the reports allow, no vehicle is invented or delayed by more than now.
