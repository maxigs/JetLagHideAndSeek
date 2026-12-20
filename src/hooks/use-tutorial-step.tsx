import { useStore } from "@nanostores/react";
import { atom } from "nanostores";

import { showTutorial } from "@/lib/context";

/** Id of the tutorial step on screen (set by TutorialDialog), null when closed. */
export const tutorialStepId = atom<string | null>(null);

/**
 * While the tutorial is open, replace a UI value (e.g. "popover open") so the
 * part the current step talks about is visible. Steps are matched by id, so the
 * desktop and phone tutorials can order their steps differently.
 */
export function useTutorialStep<T>(
    defaultValue: T,
    stepIds: string[],
    trueReplacement: T = true as T,
    falseReplacement: T = false as T,
): T {
    const $showTutorial = useStore(showTutorial);
    const $stepId = useStore(tutorialStepId);

    if ($showTutorial) {
        return $stepId !== null && stepIds.includes($stepId)
            ? trueReplacement
            : falseReplacement;
    }
    return defaultValue;
}
