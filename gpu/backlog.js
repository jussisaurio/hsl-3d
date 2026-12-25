// How far the graphics card is behind the page. The browser goes on asking for the next
// picture however long the card needs for the last ones. An iPhone that needed 37 ms for
// each got a new one every 16: they queued up, every touch showed a third of a second
// late, and calls in the middle of a drawing stood still for up to 0.7 s. Safari also ends
// its whole graphics process when anything takes more than 3 s from being sent to done.
//   sent(done)  a picture went off, `done` resolves when the card has finished it
//   behind()    whether to leave this refresh out: two on their way, the older one late
export function backlog({ late = 40, forget = 4000, clock = () => performance.now() } = {}) {
  const pictures = [];
  return {
    sent(done) {
      const picture = { at: clock() }, gone = () => { const i = pictures.indexOf(picture); if (i >= 0) pictures.splice(i, 1); };
      pictures.push(picture);
      done.then(gone, gone);
    },
    behind() {
      // An answer that never comes must not stop the city.
      while (pictures.length && clock() - pictures[0].at > forget) pictures.shift();
      return pictures.length > 1 && clock() - pictures[0].at > late;
    },
  };
}
