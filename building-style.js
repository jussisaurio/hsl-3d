// One character per footprint. Low digit selects an atlas cell. The
// quotient supplies finish variation within that architectural family.
export const alphabet =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
export function buildingStyle(p, x, z, height) {
  const year = Number(p?.c_valmpvm?.slice(0, 4)) || 0;
  const material = +p?.c_julkisivu;
  const use = p?.c_kayttark || "";
  const seed = Math.abs(
    Math.imul(
      p?.tietopalvelu_id || Math.round(x * 13 + z * 109),
      2654435761,
    ) >>> 0,
  );
  const low = height < 10,
    house = /^0[124]/.test(use);
  let style;
  if (
    material === 5 ||
    ((!material || material === 7) && p?.c_rakeaine === "4")
  )
    style = 4;
  else if (material === 6) style = 5;
  else if (/^[67]/.test(use) || material === 3)
    style = material === 2 || (year && year < 1950) ? 7 : 5;
  else if (material === 2) style = year >= 1985 && /^03/.test(use) ? 8 : 2;
  else if (/^[1235]/.test(use) && year >= 1960) style = 5;
  else if (material === 1) style = 3;
  else if (year && year < 1918) style = 6;
  else if (year && year < 1935) style = 0;
  else if (year && year < 1960) style = 1;
  else if (year >= 1960) style = year >= 1990 ? 1 : 3;
  else if (house || (low && (z < -2300 || x > 2800 || z > 2200))) style = 4;
  else if (x < -900 && z > 1000) style = seed % 2 ? 8 : 2;
  else if (z < -2000) style = [1, 2, 3, 3, 8][seed % 5];
  else if (x < -500 && z < 800) style = [0, 1, 1, 2][seed % 4];
  else style = [0, 1, 2, 6, 6][seed % 5];
  return style + 9 * ((seed >>> 8) % 7);
}
