const key = "hsl3d-saved-stops";
export function savedStops(storage = () => window.localStorage) {
  let codes = [],
    temporary = false;
  function read() {
    if (temporary) return codes;
    let raw;
    try {
      raw = storage().getItem(key);
    } catch {
      temporary = true;
      return codes;
    }
    try {
      const values = raw ? JSON.parse(raw) : [];
      codes = [
        ...new Set(
          values.filter(
            (code) =>
              typeof code === "string" && /^\p{L}{1,2}\d{4}(?:-\d{7})?$/u.test(code),
          ),
        ),
      ];
    } catch {
      codes = [];
    }
    return codes;
  }
  return {
    key,
    read,
    get temporary() {
      return temporary;
    },
    set(code, save) {
      codes = read().filter((value) => value !== code);
      if (save) codes.unshift(code);
      if (!temporary) {
        try {
          storage().setItem(key, JSON.stringify(codes));
        } catch {
          temporary = true;
        }
      }
    },
  };
}
