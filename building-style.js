// One character per footprint. Low digit selects an atlas cell. The
// quotient supplies finish variation within that architectural family.
export const alphabet =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
// The atlas order and the packed survey codes are a shared asset format.
export const facade = Object.freeze({
  classic: 0,
  plaster: 1,
  brick: 2,
  concrete: 3,
  timber: 4,
  glazed: 5,
  ornate: 6,
  factory: 7,
  modernBrick: 8,
});
export const familyCount = Object.keys(facade).length;
const variations = Math.floor(alphabet.length / familyCount);
const finishes = Array.from({ length: variations * familyCount }, (_, code) =>
  Object.freeze({
    code,
    family: code % familyCount,
    variation: Math.floor(code / familyCount),
  }),
);
export function readFinish(symbol, key, id) {
  const finish = finishes[alphabet.indexOf(symbol)];
  if (!finish || symbol?.length !== 1)
    throw Error("Invalid building finish " + key + " at " + id);
  return finish;
}
export function floorCount(height, family) {
  return Math.max(
    1,
    Math.round(height / (family === facade.ornate ? 3.8 : 3.25)),
  );
}
const {
  classic,
  plaster,
  brick,
  concrete,
  timber,
  glazed,
  ornate,
  factory,
  modernBrick,
} = facade;
const unclassified = [classic, plaster, brick, concrete];
const northern = [plaster, brick, concrete, concrete, modernBrick];
const western = [classic, plaster, plaster, brick];
const central = [classic, plaster, brick, ornate, ornate];

export function facadeVariant(finish, height, seed) {
  if (!finish)
    return (
      (height < 8
        ? facade.timber
        : unclassified[Math.floor(seed * unclassified.length)]) + seed
    );
  return finish.family + (finish.variation + seed) / variations;
}

export function buildingStyle(p, x, z, height) {
  const year = Number(p?.c_valmpvm?.slice(0, 4)) || 0;
  const material = +p?.c_julkisivu;
  const use = p?.c_kayttark || "";
  const seed = Math.abs(
    Math.imul(
      p?.tietopalvelu_id || Math.round(x * 13 + z * 109),
      2654435761,
    ) >>> 0,
  );
  const low = height < 10,
    house = /^0[124]/.test(use);
  let style;
  if (
    material === 5 ||
    ((!material || material === 7) && p?.c_rakeaine === "4")
  )
    style = timber;
  else if (material === 6) style = glazed;
  else if (/^[67]/.test(use) || material === 3)
    style = material === 2 || (year && year < 1950) ? factory : glazed;
  else if (material === 2)
    style = year >= 1985 && /^03/.test(use) ? modernBrick : brick;
  else if (/^[1235]/.test(use) && year >= 1960) style = glazed;
  else if (material === 1) style = concrete;
  else if (year && year < 1918) style = ornate;
  else if (year && year < 1935) style = classic;
  else if (year && year < 1960) style = plaster;
  else if (year >= 1960) style = year >= 1990 ? plaster : concrete;
  else if (house || (low && (z < -2300 || x > 2800 || z > 2200)))
    style = timber;
  else if (x < -900 && z > 1000) style = seed % 2 ? modernBrick : brick;
  else if (z < -2000) style = northern[seed % northern.length];
  else if (x < -500 && z < 800) style = western[seed % western.length];
  else style = central[seed % central.length];
  return style + familyCount * ((seed >>> 8) % variations);
}
