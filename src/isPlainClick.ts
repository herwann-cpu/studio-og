import type { MouseEvent } from 'react';

/** Faux pour Cmd/Ctrl/Maj-clic : le navigateur garde alors son comportement (nouvel onglet). */
export function isPlainClick(e: MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
