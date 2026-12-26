import { execFileSync } from "node:child_process";

// How the page starts the app. The graphics card comes first: it answers later,
// and an `await` in a module of the app would make the bundler cut the opening
// into 140 files. So the page opens the card (gpu/start.js) and only then adds
// the script of the app. A browser without a card downloads nothing at all.
const tag = /[ \t]*<(?:script type="module"|link rel="modulepreload")[^>]*>(?:<\/script>)?\n?/g;

// `first` are modules that should run before those the page names itself.
// `build` is what the report calls this version.
// The report counts what is made on the card, so the card opens only when it is there.
export function gatePage(html, { start, report, first = [], build = "" }) {
  const modules = [...first], ahead = [];
  const plain = html.replace(tag, (text) => {
    const [, kind, path] = /(src|href)="([^"]+)"/.exec(text) ?? [];
    if (!path) throw Error("A module inside the page cannot wait for the graphics card");
    // What the development server adds for itself.
    if (path.includes("/@")) return text;
    const list = kind === "src" ? modules : ahead;
    if (!list.includes(path)) list.push(path);
    return "";
  });
  if (!modules.length || !plain.includes("hslCard=")) throw Error("The page does not ask for a graphics card before its modules");
  const at = plain.lastIndexOf("</body>");
  return plain.slice(0, at) + `  <script>
      {
        const add=(tag,more)=>document.body.append(Object.assign(document.createElement(tag),{crossOrigin:"",...more}));
        const run=()=>{for(const src of ${JSON.stringify(modules)})add("script",{type:"module",async:false,src})};
        const told=globalThis.hslFaults&&import(${JSON.stringify(report)}).then(({showReport})=>showReport(${JSON.stringify(build)})).catch(console.error);
        hslCard.then(card=>{
          if(!card)return;
          for(const href of ${JSON.stringify(ahead)})add("link",{rel:"modulepreload",href});
          const go=()=>import(${JSON.stringify(start)}).then(({begin})=>begin()).then(run);
          return told?told.then(go):go();
        });
      }
    </script>
  ` + plain.slice(at);
}

function commit(root) {
  try { return execFileSync("git", ["describe", "--always", "--exclude=*", "--abbrev=8", "--dirty=+"], { cwd: root, encoding: "utf8" }).trim(); } catch { return "unknown"; }
}

// For Vite, which gives the two files their names in the release. `first`
// picks chunks by their name.
export function cardFirst({ first = [] } = {}) {
  const files = { start: "gpu/start.js", report: "presentation/phone-report.js" }, calls = { start: "begin", report: "showReport" };
  let base = "/", root = "", building = false, build = "development";
  return {
    name: "card-first",
    configResolved(config) { base = config.base; root = config.root; building = config.command === "build"; if (building) build = commit(root); },
    buildStart() {
      // With the folder: the bundler looks from where it was started, and the tools
      // build other checkouts and older versions than the one they stand in.
      if (building) for (const kind in files) this.emitFile({ type: "chunk", id: `${root}/${files[kind]}`, preserveSignature: "strict" });
    },
    transformIndexHtml: {
      order: "post",
      handler(html, { bundle }) {
        if (!html.includes("hslCard=")) return;
        const paths = {}, chunks = Object.values(bundle ?? {}).filter(({ type }) => type === "chunk");
        for (const kind in files) {
          const own = chunks.find(({ facadeModuleId }) => facadeModuleId?.endsWith("/" + files[kind]));
          // Vite leaves out what no module asks for, and only the page does.
          if (building && !own?.exports.includes(calls[kind])) throw Error("Not in the release: " + calls[kind] + " of " + files[kind]);
          // renderer.js takes the canvas as soon as it is loaded. Before the card is open
          // that leaves none for WebGPU, and the visitor gets the page without a city.
          const loaded = new Set(own && [own]);
          for (const { imports = [], moduleIds = [] } of loaded) {
            if (moduleIds.some((id) => id.endsWith("/renderer.js"))) throw Error(files[kind] + " loads the renderer before the card is open");
            for (const name of imports) if (bundle[name]) loaded.add(bundle[name]);
          }
          paths[kind] = base + (own?.fileName ?? files[kind]);
        }
        return gatePage(html, { ...paths, build, first: first.map((name) => base + chunks.find((chunk) => chunk.name === name).fileName) });
      },
    },
  };
}
