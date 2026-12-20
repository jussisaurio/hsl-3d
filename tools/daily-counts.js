if (!process.env.COUNTS_READ_KEY) process.loadEnvFile(".env.counts");
const response = await fetch(
  "https://hsl-3d-journey.hsl3d.workers.dev/api/counts",
  {
    redirect: "error",
    headers: { Authorization: "Bearer " + process.env.COUNTS_READ_KEY },
  },
);
if (!response.ok) throw Error("Read failed " + response.status);
const rows = await response.json();
console.log("UTC day totals · features counted once per page load");
console.log(
  "uniqueIPsEstimate counts distinct IPs since ipCountStartedUTC. Several people can share an IP and one person can use several.",
);
for (const row of rows) console.log(row);

if (process.argv.includes("--visits")) {
  const { summarize } = await import("../visit-report.js");
  let after = 0;
  const reports = [];
  for (;;) {
    const page = await fetch(
      "https://hsl-3d-journey.hsl3d.workers.dev/api/counts?visits&after=" +
        after,
      {
        redirect: "error",
        headers: { Authorization: "Bearer " + process.env.COUNTS_READ_KEY },
      },
    );
    if (!page.ok) throw Error("Visit read failed " + page.status);
    const batch = await page.json();
    if (!batch.length) break;
    if (!(batch.at(-1).cursor > after)) throw Error("Visit report unavailable");
    after = batch.at(-1).cursor;
    reports.push(...batch);
  }
  console.log(
    "Visits by first received UTC date · visible seconds are lower bounds. Missing exit reports are common on mobile.",
  );
  for (const day of summarize(reports)) {
    const { visits, ...summary } = day;
    console.log(summary);
    if (process.argv.includes("--paths"))
      for (const visit of visits)
        console.log(
          visit.id,
          visit.seconds + "s",
          visit.state,
          visit.flags.join(" "),
          visit.path.map(([s, k]) => s + "s " + k).join(" → "),
        );
  }
}
