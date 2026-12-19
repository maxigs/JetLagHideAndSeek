import { type ComponentProps, useState } from "react";

import { Input } from "@/components/ui/input";
import { useLanguage } from "@/i18n";
import { formatDecimal, parseDecimal } from "@/lib/decimal";

/**
 * Text field for a non-negative decimal number. Unlike type="number" it
 * accepts a decimal comma, shows the decimal keypad on phones, and keeps what
 * was typed ("1,") until it is a number.
 */
export const DecimalInput = ({
    value,
    onValueChange,
    max,
    ...props
}: Omit<ComponentProps<typeof Input>, "value" | "onChange" | "type" | "max"> & {
    value: number;
    onValueChange: (value: number) => void;
    /** Larger values are not passed on */
    max?: number;
}) => {
    const language = useLanguage();
    const [draft, setDraft] = useState(() => formatDecimal(value, language));

    // Follow changes from outside (dragging a pin, loading a game, language),
    // adjusted during render instead of in an effect (no extra render pass)
    const [synced, setSynced] = useState({ value, language });
    if (synced.value !== value || synced.language !== language) {
        setSynced({ value, language });
        if (parseDecimal(draft) !== value) {
            setDraft(formatDecimal(value, language));
        }
    }

    return (
        <Input
            {...props}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={draft}
            onChange={(e) => {
                setDraft(e.target.value);
                const parsed = parseDecimal(e.target.value);
                if (parsed !== null && (max === undefined || parsed <= max)) {
                    onValueChange(parsed);
                }
            }}
        />
    );
};
