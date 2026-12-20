import { type ComponentProps, useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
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
    const [draft, setDraft] = useState(() => formatDecimal(value, "en"));

    // Follow changes from outside (dragging a pin, loading a game)
    useEffect(() => {
        if (parseDecimal(draft) !== value) {
            setDraft(formatDecimal(value, "en"));
        }
    }, [value]);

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
