import { describe, expect, test } from "vitest";

import { formatDecimal, parseDecimal } from "@/lib/decimal";

describe("parseDecimal", () => {
    test.each([
        ["1", 1],
        ["1.5", 1.5],
        ["1,5", 1.5],
        [" 0,25 ", 0.25],
        ["1.", 1],
        ["1,", 1],
        [",5", 0.5],
    ])("parses %j", (text, value) => {
        expect(parseDecimal(text)).toBe(value);
    });

    test.each(["", "-1", "abc", "1,000.5", "1.2.3", "1e3", "Infinity"])(
        "rejects %j",
        (text) => {
            expect(parseDecimal(text)).toBeNull();
        },
    );
});

describe("formatDecimal", () => {
    test("uses the language's decimal separator", () => {
        expect(formatDecimal(1.5, "en")).toBe("1.5");
        expect(formatDecimal(1.5, "de")).toBe("1,5");
        expect(formatDecimal(10, "de")).toBe("10");
    });

    test("leaves non-finite numbers empty", () => {
        expect(formatDecimal(NaN, "en")).toBe("");
    });
});
