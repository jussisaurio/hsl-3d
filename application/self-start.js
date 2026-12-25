// Whether the film begins by itself. After the title the view stands still, and
// a first visitor does not know that the best of the city is down in its streets.
// `page` holds the marks of index.html: a visit with a title, one that has been
// here before (`again`), one whose address asks for something, one without
// motion, and the first sign of a person. Whoever
// has touched anything keeps the map for the rest of the visit.
export const wait = 12000; // milliseconds from the end of the title
export function createSelfStart(page, { saveData = () => false } = {}) {
  let done = !page.contains("first") || page.contains("again") || page.contains("linked") || page.contains("still");
  let waited = 0, last;
  return (now) => {
    if (done || (done = page.contains("touched"))) return false;
    if (!page.contains("open")) return false;
    // A tab in the background gets no frames, and that time does not count.
    waited += Math.min(1000, now - (last ?? now));
    last = now;
    if (waited < wait || page.contains("first")) return false;
    done = true;
    return !saveData();
  };
}
