// Let the native modal stack handle focus trapping and Escape. A close event
// is queued by the browser and can arrive after the same plan has reopened.
export function createDialog(
  panel,
  { closeButton, backdrop = false, dispose },
) {
  let mounted = false,
    parent;
  function detach() {
    if (!mounted || panel.open) return;
    mounted = false;
    parent?.removeEventListener("abort", close);
    parent = undefined;
    panel.remove();
    dispose();
  }
  function close() {
    panel.close();
    detach();
  }
  function open(opener, signal) {
    signal?.throwIfAborted();
    if (mounted) {
      if (panel.open) return;
      detach();
    }
    // Safari doesn't always focus a tapped button. Give the native dialog
    // a return target before it takes focus, including for nested dialogs.
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    signal?.throwIfAborted();
    document.body.append(panel);
    mounted = true;
    parent = signal;
    parent?.addEventListener("abort", close, { once: true });
    try {
      panel.showModal();
    } catch (error) {
      detach();
      throw error;
    }
  }
  panel.onkeydown = (event) => event.stopPropagation();
  panel.onclose = detach;
  if (backdrop)
    panel.onclick = (event) => {
      if (event.target === panel) close();
    };
  closeButton.onclick = close;
  return { open, close };
}
