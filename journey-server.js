import { pagesOrigin } from "./api-contract.js";
import { createServer } from "node:http";
import { journeyApi } from "./journey-api.js";
if (!process.env.DIGITRANSIT_KEY) throw Error("Missing DIGITRANSIT_KEY");
const routes = journeyApi(
  process.env.DIGITRANSIT_KEY,
  process.env.JOURNEY_ORIGIN || pagesOrigin,
);
createServer(routes).listen(Number(process.env.PORT || 8787));
