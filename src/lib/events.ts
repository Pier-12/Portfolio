export const OPEN_PALETTE_EVENT = "open-command-palette";
export const OPEN_TERMINAL_EVENT = "open-terminal";
export const RELAUNCH_EVENT = "relaunch-countdown";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

export function openTerminal() {
  window.dispatchEvent(new Event(OPEN_TERMINAL_EVENT));
}

export function relaunchCountdown() {
  window.dispatchEvent(new Event(RELAUNCH_EVENT));
}
