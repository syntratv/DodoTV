import { useEffect, useRef } from 'react';

/**
 * Keyboard behaviour for a dialog portalled into <body>: focus moves to the
 * close button, Escape closes it, focus stays inside it, and focus returns to
 * where it was afterwards. The dialog itself must set `aria-modal`.
 *
 * The page behind is not marked `inert`: that restyles every element and made
 * dialogs slow to open.
 */
export function useDialog(onClose: () => void) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
      if (e.key !== 'Tab') return;

      // Wrap around at both ends of the dialog.
      const stops = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, iframe'
        ) ?? []
      );
      if (stops.length === 0) return;
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        stops[e.shiftKey ? stops.length - 1 : 0].focus();
      }
    };
    // Key presses inside an embedded video are not reported to this page, so
    // also bring focus back if it ever lands outside the dialog.
    const keepInside = (e: FocusEvent) => {
      if (!dialogRef.current?.contains(e.target as Node)) closeRef.current?.focus();
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('focusin', keepInside);

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('focusin', keepInside);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return { dialogRef, closeRef };
}
