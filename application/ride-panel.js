// Panel preferences belong to one selection. Reports can disappear or be
// replaced while the same rider remains aboard.
export class RidePanel {
  #selection;
  #chasing = false;
  #inside = false;
  #touch;
  #pass = false;
  #layout = "full";

  constructor(touch) {
    this.#touch = touch;
  }

  get layout() {
    return this.#layout;
  }

  get canHide() {
    return this.#chasing && (this.#touch || this.#pass);
  }

  sync({ selection, chasing, inside }, { pass = false } = {}) {
    const changed = selection !== this.#selection || chasing !== this.#chasing;
    this.#selection = selection;
    this.#chasing = chasing;
    this.#inside = inside;
    if (changed) {
      this.#pass = chasing && !!pass;
      if (this.canHide) this.#layout = "pocket";
      else if (selection && !chasing && this.#touch) this.#layout = "strip";
      else this.open();
    } else if (!inside && this.layout === "mini") this.open();
  }

  open() {
    this.#layout = "full";
  }

  hide() {
    if (!this.canHide) return false;
    this.#layout = "pocket";
    return true;
  }

  toggleDetails() {
    if (this.#touch && this.#selection && !this.#chasing)
      this.#layout = this.layout === "strip" ? "full" : "strip";
  }

  toggleFold() {
    if (!this.#inside) return false;
    this.#layout = this.layout === "full" ? "mini" : "full";
    return true;
  }
}
