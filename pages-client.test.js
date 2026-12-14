import assert from "node:assert/strict";
import { nearbyPhotos } from "./pages-client.js";
assert.deepEqual(nearbyPhotos(600,600,1370),["/ortho/9327-4742.webp"]);
assert.deepEqual(nearbyPhotos(600,600,80),[]);
assert.deepEqual(nearbyPhotos(105,400,80),["/ortho/9326-4742.webp"]);
assert.deepEqual(nearbyPhotos(-120,-400,80),["/ortho/9327-4741.webp"]);
assert.deepEqual(nearbyPhotos(600,-100,1300),["/ortho/9327-4741.webp","/ortho/9327-4742.webp"]);
