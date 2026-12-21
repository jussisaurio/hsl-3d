// Minimal pointer surface for the race proof and controls tests.
export function stickSurface() {
  const host = new EventTarget();
  const children = new Set();
  const captured = new Set();
  const parent = {
    append: (element) => children.add(element),
    ownerDocument: {
      defaultView: host,
      createElement() {
        return Object.assign(new EventTarget(), {
          style: {},
          append() {},
          remove() {
            children.delete(this);
          },
          getBoundingClientRect: () => ({
            left: 0,
            top: 0,
            width: 78,
            height: 78,
          }),
          setPointerCapture: (id) => captured.add(id),
          hasPointerCapture: (id) => captured.has(id),
          releasePointerCapture: (id) => captured.delete(id),
        });
      },
    },
  };
  return {
    parent,
    host,
    captured,
    children,
    send(name, clientX, clientY, pointerId = 1) {
      const [pad] = children;
      pad.dispatchEvent(
        Object.assign(new Event(name), { pointerId, clientX, clientY }),
      );
    },
  };
}
