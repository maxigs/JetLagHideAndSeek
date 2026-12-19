import { persistentAtom } from "@nanostores/persistent";
import { useSyncExternalStore } from "react";

import { de } from "./de";
import { en, type Messages } from "./en";

export type { Messages };

export type Language = "en" | "de";

export const LANGUAGES: Record<Language, string> = {
    en: "English",
    de: "Deutsch",
};

const MESSAGES: Record<Language, Messages> = { en, de };

const detectLanguage = (): Language => {
    if (typeof navigator === "undefined") return "en";
    return navigator.language?.toLowerCase().startsWith("de") ? "de" : "en";
};

/** Falls back to the browser language until the user picks one explicitly. */
export const language = persistentAtom<Language>("language", detectLanguage(), {
    encode: (value) => value,
    decode: (value) => (value in MESSAGES ? (value as Language) : "en"),
});

/** For non-React code (toasts, loading texts). Read it when the text is shown, not at module load. */
export const getMessages = (): Messages => MESSAGES[language.get()] ?? en;

const subscribe = (callback: () => void) => language.listen(() => callback());

/**
 * The current language, re-rendering on change. Uses "en" while hydrating
 * server-rendered (client:load) islands so the markup matches, then switches.
 */
export const useLanguage = (): Language =>
    useSyncExternalStore(subscribe, language.get, () => "en");

export const useT = (): Messages => MESSAGES[useLanguage()] ?? en;

/**
 * Question type labels and groups come from zod `.describe()` strings in
 * `src/maps/schema.ts`; those English strings are the lookup keys.
 */
export const translateSchema = (
    messages: Messages,
    description: string | undefined,
): string => (description && messages.schema[description]) || description || "";

if (typeof document !== "undefined") {
    language.subscribe((value) => {
        document.documentElement.lang = value;
    });
}
