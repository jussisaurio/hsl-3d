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
