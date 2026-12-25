// Nominal vector-map widths in metres. Paths and transit reservations are
// painted on the base map. Only actual rail routes get a track mesh.
export const roadWidths = Object.freeze({
  motorway: 14,
  trunk: 13,
  primary: 12,
  secondary: 10,
  tertiary: 9,
  minor: 7,
  service: 4,
});
export const mapWidths = Object.freeze({
  ...roadWidths,
  path: 2,
  rail: 3,
  transit: 2,
});
// Full widths of the clear strip around carriageways. Ortho masks
// and yard planting allow the same extra margin on either side.
export function clearedRoadWidth(type) {
  const width = roadWidths[type];
  return width ? width + (type === "service" ? 2 : 3) : undefined;
}
export const strip = Object.freeze({
  road: 0,
  pavement: 1,
  tram: 2,
  railway: 3,
  zebra: 4,
  line: 5,
  hatch: 6,
  border: 7,
  speed30: 8,
  exposedTram: 9,
  terminal: 10, // longitudinal coordinate is signed distance from the registered buffer
  junction: 11, // plain asphalt over the kerbs and markings of a crossing road
  tactile: 12, // lowered kerb and warning studs, transverse from the road axis
  kerb: 13, // granite kerb of a mapped pavement or square, transverse from its line
  garden: 14, // gravel along a house or a path from its door, see garden.js
});
// What the shader of the streets draws, which has no holes, and what the one of
// kerbs and marks draws, which has. The station paints out old lanes with asphalt.
export const wholeStrips = [strip.road, strip.junction, strip.tram, strip.railway, strip.terminal, strip.garden];
export const holedStrips = [strip.pavement, strip.kerb, strip.tactile, strip.zebra, strip.line, strip.hatch,
  strip.border, strip.speed30, strip.exposedTram, strip.junction];
// Metres from one seam in the asphalt to the next and from one dash of a lane
// line to the next. A seam always lies in a gap between two dashes.
export const lap = 30, dashes = 7.5;
// Streets of this half width have a kerb and pavement on both sides.
export const kerbed = (half) => half >= 3.5 && half <= 6;
export const tracks = Object.freeze({
  tram: { halfWidth: 0.83, gauge: 1 },
  railway: { halfWidth: 1.55, gauge: 1.524 },
});

// XYZ, transverse and longitudinal coordinates, then a flat surface word.
// An integer with 8 type bits and 16 millimetre bits is exact in Float32.
// Terrain cutting copies this word unchanged through every split.
// The mesh that holds all strips of a tile goes by this name.
export const streetName = "Street strips";
export const vertexStride = 6;
// The height of a strip whose way the map marks as a bridge, before it is draped.
export const bridgeMark = 1;
export const stripStride = 6 * vertexStride;
export const typeUnit = 65536;
export const metresToMm = 1000;
const types = new Set(Object.values(strip));
export function stripCode(kind, halfWidth = 0) {
  const mm = Math.round(halfWidth * metresToMm);
  if (!types.has(kind) || !(halfWidth >= 0 && mm < typeUnit))
    throw new RangeError("Invalid street strip");
  return kind * typeUnit + mm;
}
export const stripType = (code) => Math.floor(code / typeUnit);
export const stripWidth = (code) => (code % typeUnit) / metresToMm;

// Recover the centre line from the mitered edges before terrain cutting.
// The two triangles use corners A B C, C D A.
export function stripAxis(raw, i, out) {
  const b = i + vertexStride,
    c = i + 2 * vertexStride,
    d = i + 4 * vertexStride;
  out.x = (raw[i] + raw[d]) * 0.5;
  out.z = (raw[i + 2] + raw[d + 2]) * 0.5;
  out.u = (raw[b] + raw[c]) * 0.5;
  out.v = (raw[b + 2] + raw[c + 2]) * 0.5;
  out.length = Math.hypot(out.u - out.x, out.v - out.z);
  if (out.length < 0.1) return false;
  out.dx = (out.u - out.x) / out.length;
  out.dz = (out.v - out.z) / out.length;
  out.width = stripWidth(raw[i + 5]);
  out.t = raw[i + 4];
  return true;
}
