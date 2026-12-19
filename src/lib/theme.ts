import { persistentAtom } from "@nanostores/persistent";

import { baseTileLayer } from "@/lib/context";

export type Theme = "light" | "dark";

/**
 * Bright is the default. The value is stored raw under "theme" so the inline
 * script in Layout.astro can apply it before first paint.
 */
export const theme = persistentAtom<Theme>("theme", "light", {
    encode: (value) => value,
    decode: (value) => (value === "dark" ? "dark" : "light"),
});

if (typeof document !== "undefined") {
    theme.subscribe((value) => {
        document.documentElement.classList.toggle("dark", value === "dark");
    });
}

/** Switches the colour mode and, if the map uses a CARTO base map, its matching variant. */
export const setTheme = (next: Theme) => {
    theme.set(next);

    const layer = baseTileLayer.get();
    if (next === "dark" && (layer === "voyager" || layer === "light")) {
        baseTileLayer.set("dark");
    } else if (next === "light" && layer === "dark") {
        baseTileLayer.set("voyager");
    }
};
