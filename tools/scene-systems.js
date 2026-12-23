// Which system a source file belongs to. The first match wins.
const rules = [
  ["shadow", /^sunlight/],
  ["reflections", /^(reflection|glazing|vehicle-reflections|gpu-stages)/],
  ["post", /^(optics|temporal|aerial-cache|sun-shafts|stage-draw|gesture-load)/],
  ["roofs", /^(roof|kaivokatu)/],
  ["walls", /^(municipal|facade|wall-|window-|balcon|shop-|street-fronts|promenade|pohjoisesplanadi|rooms|night-window|prints|buildings?[.-]|building-|skyline|opening-region|retail)/],
  ["cars", /^(car-|simulation\/traffic|parked-cars|traffic|presentation\/street-traffic|application\/street-traffic|infrastructure\/traffic)/],
  ["bikes", /^bicycles/],
  ["people", /^(simulation\/(walk|shelter|crowd|ped|board|alight)|crowd|pedestrian|wardrobe|passengers|presentation\/crowd|street-population|walk-|vehicle-people)/],
  ["trees", /^(vegetation|branch|grove|tree|market-light|presentation\/night-ground)/],
  ["grass", /^(meadow|turf|lawn)/],
  ["snow", /^(snow|weather|rain)/],
  ["street kit", /^(street-kit|presentation\/(street-kit|stop-|market-ground)|stops|lanterns|signals|signal-|boards|railway-wires|catenary|bridge-model|station-wire|track-ends|market\.|market-front|bazaar|poster|islands|shelter|crossings|night-room)/],
  ["landmarks", /^(landmark|monument|cathedral|uspenski|parliament|palace|esplanade-palaces|classical|sculpture|keisarin|kirjatalo|grilli|station|kauppa|west-|concourse|subway|stadium|skywheel|pasila|island-|jetty|harbor|terminal|arcade|market-hall|presentation\/station)/],
  ["interiors", /^(cabin|interior|coach-seat|driver-cab|cab-|carriage|train-cushion|deck-|vehicle-instruments|bus-wheel)/],
  ["vehicles", /^(vehicle|fleet|tram|train|presentation\/(vehicle|fleet|coach)|coach|sm5|ferry|simulation\/|rail-|route-line|markers|feed|hfp|infrastructure\/(vehicle|fleet))/],
  ["water", /^(ais|sea|marine|reflected-bank|gulls|harbour|shoal|ship)/],
  ["sky", /^(look|lighting|sky|stars|aurora|application\/sky)/],
  ["ground", /^(world|street|streets|ortho|terrain|paving|ground|surface|presentation\/(street-surface|ground|tile-vertex|regional-backdrop)|footways|road|tile|aerial-atlas|infrastructure\/tile|application\/street)/],
  ["interface", /^(main|presentation|application|movement|overview|finder|walk|ambience|frame-|trip|excursions|line-hops|domain\/projection|domain\/map)/],
];
export const systems = [...new Set(rules.map(([name]) => name))];
// Shared builders appear first in a stack, so take the first file with a rule.
const builders = /^(monument-kit|instanced|geometry|mesh-|uploads|lit-shader|domain\/)/;
export function systemOf(files, name = "") {
  if (/^(roofs|kaivokatu)/.test(name)) return "roofs";
  for (const file of files) {
    if (builders.test(file) && files.length > 1) continue;
    for (const [system, pattern] of rules) if (pattern.test(file)) return system;
  }
  return "other";
}
