import { sameService, serviceIdentity } from "../domain/service.js";
import { stopSpeech } from "../domain/stop-speech.js";

// Only the next line is submitted to the browser. Muting, changing rides
// or losing the stop also discards any remaining languages.
export function announcements(host, translations = {}) {
  let current,
    service,
    previous,
    spoken,
    retry = 0,
    pending = [];
  function cancel() {
    pending = [];
    if (current) host.speechSynthesis?.cancel();
    current = null;
  }
  return (time, ride, name) => {
    const changed = !ride || !service || !sameService(service, ride);
    if (changed || previous !== name) {
      if (current || pending.length) cancel();
      if (changed) spoken = undefined;
      service = ride && serviceIdentity(ride);
      previous = name;

      retry = time + 1.4;
      return;
    }
    if (
      !name ||
      time < retry ||
      current ||
      (!pending.length && spoken === name)
    )
      return;
    try {
      const speech = host.speechSynthesis;
      if (!speech || speech.speaking || speech.pending) {
        retry = time + 1;
        return;
      }
      if (!pending.length) {
        const local = new Map();
        for (const voice of speech.getVoices()) {
          if (!voice.localService) continue;
          const language = voice.lang.toLowerCase().split(/[-_]/)[0];
          if (!local.has(language)) local.set(language, voice);
        }
        pending = stopSpeech(ride.mode, name, translations[name], local).map(
          ({ language, text }) => ({ voice: local.get(language), text }),
        );
        if (!pending.length) {
          retry = time + 3;
          return;
        }
      }
      const { voice, text } = pending.shift();
      const line = new host.SpeechSynthesisUtterance(text);
      line.voice = voice;
      line.lang = voice.lang;
      line.volume = 0.53;
      line.rate = 0.96;
      line.onend = line.onerror = () => {
        if (current === line) current = null;
      };
      current = line;
      speech.speak(line);
      spoken = name;
    } catch {
      current = null;
      spoken = undefined;
      pending = [];
      retry = time + 3;
    }
  };
}
