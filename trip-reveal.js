// Keep the live panel mounted while the user looks at a destination.
// The normal Side trips header owns Back and Close in both states.
export function revealSpot(label, trigger) {
  const panel = document.getElementById("excursion");
  const rect = panel.getBoundingClientRect();
  const map = panel.parentElement.getBoundingClientRect();
  const x = map.left + map.width / 2;
  const y = map.top + map.height / 2;
  if (rect.left > x || rect.right < x || rect.top > y || rect.bottom < y)
    return;

  const restore = document.createElement("button");
  const scroll = panel.scrollTop;
  restore.className = "trip-restore";
  restore.type = "button";
  restore.textContent = label;
  panel.querySelector(".trip-top > b").after(restore);
  panel.classList.add("trip-reveal");
  panel.scrollTop = 0;
  restore.focus({ preventScroll: true });
  restore.onclick = () => {
    panel.classList.remove("trip-reveal");
    restore.remove();
    panel.scrollTop = scroll;
    (trigger.disabled ? panel : trigger).focus({ preventScroll: true });
  };
}
