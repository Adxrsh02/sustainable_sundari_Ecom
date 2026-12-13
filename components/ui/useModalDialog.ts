import { useEffect, useRef, type SyntheticEvent } from "react";

/**
 * Drives a native modal <dialog> from React state: focus containment, Esc and focus restore come
 * from the browser. Also pauses Lenis while open. Spread `dialogProps` onto the dialog.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    window.dispatchEvent(new Event("lenis:stop"));
    return () => {
      window.dispatchEvent(new Event("lenis:start"));
      if (dialog.open) dialog.close();
    };
  }, [open]);

  return {
    ref,
    // The close event is queued, so ignore a stale one if the dialog has been reopened.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (!event.currentTarget.open) onClose();
    },
  };
}
