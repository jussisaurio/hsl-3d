// A single shape for walkers, commuters, sellers and seated passengers.
// Allocate motion fields with the tile instead of growing each object on
// its first simulation tick. No animation state is shared between people.
export function pedestrian(p) {
  return {
    attendance: p.attendance,
    corridor: p.corridor,
    vehicleMode: p.vehicleMode,
    vehicleId: p.vehicleId,
    size: p.size,
    skin: p.skin,
    hair: p.hair,
    coat: p.coat,
    choice: p.choice,
    x: p.x ?? -0,
    z: p.z ?? -0,
    yaw: p.yaw ?? -0,
    length: p.length ?? -0,
    start: p.start ?? -0,
    speed: p.speed ?? -0,
    offset: p.offset ?? -0,
    // Companions share a party. They may stop along the lane for a while.
    party: p.party ?? 0,
    stop: p.stop ?? -0,
    rest: p.rest ?? -0,
    face: p.face ?? -0,
    // A longer way over several lanes (stroll.js) and the piece of it they are on.
    // Then x, z, dx, dz, yaw and length above follow that piece.
    tour: p.tour,
    leg: 0,
    // How long they linger at a dead end, in metres of their own pace, and how
    // far from the middle of their party they walk.
    dwell: p.dwell ?? -0,
    beside: p.beside ?? -0,
    // What they bring along (domain/street-life.js), where they look and
    // how far they have broken into a run.
    prop: p.prop ?? 0,
    gaze: -0,
    run: -0,
    haste: -0,
    chase: undefined,
    glance: -Infinity,
    // The other half of a pair that holds hands.
    mate: undefined,
    seat: p.seat ?? -0,
    watch: undefined,
    crossing: undefined,
    checked: -Infinity,
    blocked: false,
    route: p.route,
    duration: p.duration ?? -0,
    seated: !!p.seated,
    market: !!p.market,
    seller: !!p.seller,
    locked: !!p.locked,
    riding: false,
    // On an escalator or in a train, where nobody steps aside.
    still: false,
    entrance: undefined,
    crosses: false,
    shelters: undefined,
    next: null,
    grip: p.grip,
    // The bicycle or scooter under them, a record of simulation/cyclists.js.
    ride: p.ride,
    bench: undefined,
    time: undefined,
    // These fields receive fractional values on the first step. Start
    // with floating-point zeros so switching to motion does not force
    // the engine to migrate every existing pedestrian object at once.
    dt: -0,
    // Whoever is not worked out in a picture coasts: seconds since they were, steps of
    // the gait a second, and their turn among the others.
    coasts: false,
    waited: -0,
    tempo: -0,
    turn: -1,
    dx: p.dx ?? -0,
    dz: p.dz ?? -0,
    vx: -0,
    vz: -0,
    ax: p.ax ?? -0,
    az: p.az ?? -0,
    px: p.px ?? -0,
    pz: p.pz ?? -0,
    lastX: -0,
    lastZ: -0,
    lastAx: -0,
    lastAz: -0,
    avoidX: -0,
    avoidZ: -0,
    y: p.y ?? -0,
    ground: p.ground,
    raise: p.raise ?? -0,
    // On a bridge, below one, or neither: domain/footway.js.
    level: p.level ?? 0,
    dir: p.dir ?? -0,
    lean: -0,
    walk: -0,
    // How far they have settled onto one leg, from 0 to 1.
    rested: p.seller ? 1 : -0,
    // Lets a transfer pick up somebody who waits at a door.
    boards: false,
    shuffle: -0,
    phase: p.phase ?? -0,
  };
}
