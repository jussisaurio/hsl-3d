import { createServer } from "node:http";
import { journeyApi } from "./journey-api.js";
if (!process.env.DIGITRANSIT_KEY) throw Error("Missing DIGITRANSIT_KEY");
const routes = journeyApi(
  process.env.DIGITRANSIT_KEY,
  process.env.JOURNEY_ORIGIN || "https://jussisaurio.github.io",
);
createServer((req, res) => {
  if (
    ["/api/journey", "/api/departures", "/api/alerts"].includes(
      req.url.split("?")[0],
    )
  )
    return routes(req, res);
  res.writeHead(404).end();
}).listen(Number(process.env.PORT || 8787));
