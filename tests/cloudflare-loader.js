// The Worker tests exercise the real entry point under Node. Only the
// platform base class is substituted. Tests supply bindings and storage.
export function resolve(specifier, context, next) {
  if (specifier === "cloudflare:workers")
    return {
      shortCircuit: true,
      url: "data:text/javascript,export class DurableObject {}",
    };
  return next(specifier, context);
}
