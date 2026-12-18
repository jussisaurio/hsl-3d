export default import.meta.glob("./footpaths/*.pack", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});
