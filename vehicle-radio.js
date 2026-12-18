import { watchEvents } from "./feed.js";
import { sharedRadio, priorityDisplay } from "./cab-radio.js";

export const watchRadio = sharedRadio(watchEvents);
export const cabSignal = priorityDisplay(watchRadio, document);
