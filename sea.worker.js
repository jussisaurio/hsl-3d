import { seaField } from "./sea-spectrum.js";
const field = seaField();
self.postMessage(field, [field.buffer]);
self.close();
