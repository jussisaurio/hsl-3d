// The release page asks the browser for its graphics card first and downloads
// the city only when there is one. A visitor whose browser cannot show it gets
// the title, its text and nothing else.
const tag = /[ \t]*<(?:script type="module"|link rel="modulepreload")[^>]*>(?:<\/script>)?\n?/g;

export const needsCard = (html) => /const everyone = true\b/.test(html);

// `begin` is script that starts the first downloads. `first` is a module that
// should run before the ones the page names itself.
export function gatePage(html, { begin, preload = [], first = [] }) {
  const modules = [...first], ahead = [...preload];
  const plain = html.replace(tag, (text) => {
    const [, kind, path] = /(src|href)="([^"]+)"/.exec(text) ?? [];
    if (!path) throw Error("A module inside the page cannot wait for the graphics card");
    const list = kind === "src" ? modules : ahead;
    if (!list.includes(path)) list.push(path);
    return "";
  });
  const gate = `<script>
    globalThis.hslCard.then(card=>{
      if(!card)return;
      for(const href of ${JSON.stringify(ahead)})document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",crossOrigin:"",href}));
      ${begin.trim()}
      const run=()=>{for(const src of ${JSON.stringify(modules)})document.body.append(Object.assign(document.createElement("script"),{type:"module",crossOrigin:"",async:false,src}))};
      // The page below this script may still be on its way.
      document.readyState==="loading"?addEventListener("DOMContentLoaded",run,{once:true}):run();
    });
    </script>`;
  const asks = plain.indexOf("hslCard="), at = plain.indexOf("</script>", asks) + "</script>".length;
  if (!modules.length || asks < 0) throw Error("The page does not ask for a graphics card before its modules");
  return plain.slice(0, at) + "\n    " + gate + plain.slice(at);
}
