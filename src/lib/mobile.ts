import { atom } from "nanostores";

/**
 * Phone layout (below the md breakpoint): which bottom tab is active.
 * "questions" and "stations" show the sidebars as bottom sheets over the map.
 */
export type MobileTab = "map" | "questions" | "stations" | "room";

export const mobileTab = atom<MobileTab>("map");

/** The options drawer; opened by its own button on desktop and by the gear icon on phones. */
export const optionsOpen = atom<boolean>(false);

/** The full-screen question menu on phones. */
export const questionMenuOpen = atom<boolean>(false);
