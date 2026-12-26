// What is drawn first? A card with tiles (every Apple one, every phone) leaves out what
// something closed will hide, as long as nothing in between can have holes. A shader that
// throws pixels away, or an edge made of samples, ends that: it has to run before the card
// knows what is seen. So trees, vehicles and roof parts come after houses and ground.
const afterGround = .9, known = new WeakMap();
export function hasHoles(material) {
  if (!known.has(material)) known.set(material, !!(material.alphaToCoverage || material.alphaTest > 0 || /\bdiscard\b/.test(material.fragmentShader ?? "")));
  return known.get(material);
}
// Only what has no place of its own moves. The others stand where their depth needs them,
// streets and lines lie on the ground from 1 on.
const place = ({ renderOrder, material }) => renderOrder === 0 && hasHoles(material) ? afterGround : renderOrder;
// As Three sorts it, which keeps a program and its textures together.
export function closedFirst(a, b) {
  return a.groupOrder - b.groupOrder || place(a) - place(b) || a.material.id - b.material.id ||
    a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;
}
