// InstantAmperage is a signed mA reading sometimes printed as a uint64.
// Never interpret charging current or adapter capacity as system power.
export function batteryWatts(report) {
  if (!/"ExternalConnected"\s*=\s*No\b/.test(report)) return;
  const ma = report.match(/^\s*"InstantAmperage"\s*=\s*(-?\d+)/m)?.[1];
  const mv = Number(report.match(/^\s*"Voltage"\s*=\s*(\d+)/m)?.[1]);
  if (!ma || !(mv > 0)) return;
  const discharge = -Number(BigInt.asIntN(64, BigInt(ma)));
  if (discharge > 0 && discharge < 50000)
    return Math.round((mv * discharge) / 1000) / 1000;
}
