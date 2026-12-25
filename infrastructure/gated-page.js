import { execFileSync } from "node:child_process";

// How the page starts the app. With WebGPU the graphics card comes first: it
// answers later, and an `await` in a module of the app would make the bundler
// cut the opening into 140 files, for everybody. So the page opens the card
// (gpu/start.js) and only then adds the script of the app. Without WebGPU
// nothing waits. Once everybody gets WebGPU (index.html), a browser without a
// card downloads nothing at all.
const tag = /[ \t]*<(?:script type="module"|link rel="modulepreload")[^>]*>(?:<\/script>)?\n?/g;
export const needsCard = (html) => /const everyone = true\b/.test(html);

// `first` are modules that should run before those the page names itself.
// `build` is what the report calls this version.
export function gatePage(html, { start, report, first = [], build = "" }) {
  const modules = [...first], ahead = [], everyone = needsCard(html);
  const plain = html.replace(tag, (text) => {
    const [, kind, path] = /(src|href)="([^"]+)"/.exec(text) ?? [];
    if (!path) throw Error("A module inside the page cannot wait for the graphics card");
    // What the development server adds for itself.
    if (path.includes("/@")) return text;
    const list = kind === "src" ? modules : ahead;
    if (!list.includes(path)) list.push(path);
    // The browser finds these early, as long as most visitors do not wait.
    return kind === "href" && !everyone ? text : "";
  });
  if (!modules.length || !plain.includes("hslCard=")) throw Error("The page does not ask for a graphics card before its modules");
  const at = plain.lastIndexOf("</body>");
  return plain.slice(0, at) + `  <script>
      {
        const add=(tag,more)=>document.body.append(Object.assign(document.createElement(tag),{crossOrigin:"",...more}));
        const run=()=>{for(const src of ${JSON.stringify(modules)})add("script",{type:"module",async:false,src})};
        if(globalThis.hslFaults)import(${JSON.stringify(report)}).then(({showReport})=>showReport(${JSON.stringify(build)}));
        if(!hslGPU)run();
        else hslCard.then(card=>{
          if(!card)return;${everyone ? `
          for(const href of ${JSON.stringify(ahead)})add("link",{rel:"modulepreload",href});` : ""}
          return import(${JSON.stringify(start)}).then(({begin})=>begin()).then(run);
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
  let base = "/", building = false, build = "development";
  return {
    name: "card-first",
    configResolved(config) { base = config.base; building = config.command === "build"; if (building) build = commit(config.root); },
    buildStart() {
      if (building) for (const kind in files) this.emitFile({ type: "chunk", id: files[kind], preserveSignature: "strict" });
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
          paths[kind] = base + (own?.fileName ?? files[kind]);
        }
        return gatePage(html, { ...paths, build, first: first.map((name) => base + chunks.find((chunk) => chunk.name === name).fileName) });
      },
    },
  };
}
