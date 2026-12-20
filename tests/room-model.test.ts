import { describe, expect, test } from "vitest";

import {
    cleanName,
    inviteUrl,
    isRoomId,
    newRoomId,
    parseProfile,
    parseRoom,
    pickColor,
    PLAYER_COLORS,
    ROOM_ID_LENGTH,
    roomIdFromSearch,
} from "@/lib/room-model";

describe("room ids", () => {
    test("are 20 letters/digits and unique", () => {
        const ids = new Set(Array.from({ length: 200 }, () => newRoomId()));
        expect(ids.size).toBe(200);
        for (const id of ids) {
            expect(id).toHaveLength(ROOM_ID_LENGTH);
            expect(isRoomId(id)).toBe(true);
        }
    });

    test("skip biased bytes instead of wrapping them", () => {
        // 248..255 would favour the first characters; they must be dropped
        let call = 0;
        const id = newRoomId((bytes) => {
            bytes.fill(call++ === 0 ? 255 : 0);
            return bytes;
        });
        expect(id).toBe("A".repeat(ROOM_ID_LENGTH));
        expect(call).toBe(2);
    });

    test("reject anything else", () => {
        expect(isRoomId("short")).toBe(false);
        expect(isRoomId("a".repeat(19) + "-")).toBe(false);
        expect(isRoomId("../../" + "a".repeat(14))).toBe(false);
        expect(isRoomId(null)).toBe(false);
    });
});

describe("invite links", () => {
    const id = "Abc123Abc123Abc123Ab";

    test("use the site's base path", () => {
        expect(inviteUrl(id, "https://x.gitlab.io", "/JetLagHideAndSeek")).toBe(
            `https://x.gitlab.io/JetLagHideAndSeek/?room=${id}`,
        );
        expect(inviteUrl(id, "https://example.com", "/")).toBe(
            `https://example.com/?room=${id}`,
        );
    });

    test("are read back from the query string", () => {
        expect(roomIdFromSearch(`?room=${id}`)).toBe(id);
        expect(roomIdFromSearch(`?hzc=abc&room=${id}`)).toBe(id);
        expect(roomIdFromSearch("?room=nope")).toBeNull();
        expect(roomIdFromSearch("")).toBeNull();
    });
});

describe("profiles", () => {
    test("names are trimmed and limited", () => {
        expect(cleanName("  Sam   Smith ")).toBe("Sam Smith");
        expect(cleanName("   ")).toBeNull();
        expect(cleanName("x".repeat(25))).toBeNull();
    });

    test("only valid profiles are accepted", () => {
        expect(parseProfile({ name: " Sam ", color: "#e53935" })).toEqual({
            name: "Sam",
            color: "#e53935",
        });
        expect(parseProfile({ name: "Sam", color: "red" })).toBeNull();
        expect(parseProfile({ name: "", color: "#e53935" })).toBeNull();
        expect(parseProfile("Sam")).toBeNull();
    });

    test("new players get a colour nobody uses", () => {
        expect(pickColor([])).toBe(PLAYER_COLORS[0]);
        expect(pickColor([PLAYER_COLORS[0], PLAYER_COLORS[1]])).toBe(
            PLAYER_COLORS[2],
        );
        expect(pickColor(PLAYER_COLORS)).toBe(PLAYER_COLORS[0]);
    });
});

describe("parseRoom", () => {
    test("reads members sorted by join time and drops broken entries", () => {
        const room = parseRoom("Abc123Abc123Abc123Ab", {
            meta: { host: "u1", createdAt: 5 },
            members: {
                u2: { name: "Bea", color: "#43a047", joinedAt: 20 },
                u1: {
                    name: "Al",
                    color: "#e53935",
                    joinedAt: 10,
                    team: "hiders",
                    online: true,
                },
                u3: { name: "", color: "#000000", joinedAt: 30 },
                u4: { name: "Cy", color: "#1e88e5", team: "referee" },
            },
        });
        expect(room?.host).toBe("u1");
        expect(room?.members.map((m) => m.uid)).toEqual(["u4", "u1", "u2"]);
        expect(room?.members.find((m) => m.uid === "u1")).toMatchObject({
            team: "hiders",
            online: true,
        });
        expect(room?.members.find((m) => m.uid === "u4")?.team).toBeNull();
    });

    test("needs a host", () => {
        expect(parseRoom("x", null)).toBeNull();
        expect(parseRoom("x", { members: {} })).toBeNull();
        expect(parseRoom("x", { meta: { createdAt: 1 } })).toBeNull();
    });
});
