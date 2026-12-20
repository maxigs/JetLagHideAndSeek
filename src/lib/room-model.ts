/**
 * Game rooms: data shapes and pure helpers (no Firebase here, so they can be
 * unit-tested). The live part is in lib/room.ts, the security rules that must
 * match these shapes are in database.rules.json.
 */

/** URL parameter of invite links: ?room=<id> */
export const ROOM_URL_PARAM = "room";

/** Room ids are the invite: long and random so they cannot be guessed */
export const ROOM_ID_LENGTH = 20;
const ROOM_ID_ALPHABET =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const ROOM_ID_PATTERN = new RegExp(`^[A-Za-z0-9]{${ROOM_ID_LENGTH}}$`);

export const isRoomId = (value: unknown): value is string =>
    typeof value === "string" && ROOM_ID_PATTERN.test(value);

/** About 119 bits of randomness, from the browser's secure generator */
export const newRoomId = (
    random: (bytes: Uint8Array<ArrayBuffer>) => Uint8Array = (b) =>
        crypto.getRandomValues(b),
): string => {
    const id: string[] = [];
    while (id.length < ROOM_ID_LENGTH) {
        for (const byte of random(new Uint8Array(ROOM_ID_LENGTH))) {
            // 62 * 4 = 248: drop 248..255 so every character is equally likely
            if (byte < 248 && id.length < ROOM_ID_LENGTH) {
                id.push(ROOM_ID_ALPHABET[byte % 62]);
            }
        }
    }
    return id.join("");
};

/** Invite link for a room, on whatever site and base path the app runs */
export const inviteUrl = (
    roomId: string,
    origin: string,
    baseUrl: string,
): string => {
    const url = new URL(baseUrl.replace(/\/?$/, "/"), origin);
    url.searchParams.set(ROOM_URL_PARAM, roomId);
    return url.href;
};

/** The room id from an invite link's query string, if it is valid */
export const roomIdFromSearch = (search: string): string | null => {
    const id = new URLSearchParams(search).get(ROOM_URL_PARAM);
    return isRoomId(id) ? id : null;
};

/** Player colours: distinct on the map in bright and dark mode */
export const PLAYER_COLORS = [
    "#e53935",
    "#fb8c00",
    "#fdd835",
    "#43a047",
    "#00acc1",
    "#1e88e5",
    "#8e24aa",
    "#d81b60",
] as const;

export const NAME_MAX_LENGTH = 24;

/** Trimmed name, or null when it is empty or too long */
export const cleanName = (name: string): string | null => {
    const trimmed = name.trim().replace(/\s+/g, " ");
    return trimmed.length > 0 && trimmed.length <= NAME_MAX_LENGTH
        ? trimmed
        : null;
};

export const isColor = (value: unknown): value is string =>
    typeof value === "string" && /^#[0-9a-f]{6}$/.test(value);

export interface PlayerProfile {
    name: string;
    color: string;
}

export const parseProfile = (value: unknown): PlayerProfile | null => {
    if (!value || typeof value !== "object") return null;
    const { name, color } = value as Record<string, unknown>;
    const clean = typeof name === "string" ? cleanName(name) : null;
    return clean && isColor(color) ? { name: clean, color } : null;
};

/** The first colour nobody in the room uses yet (or the first one) */
export const pickColor = (taken: Iterable<string>): string => {
    const used = new Set(taken);
    return PLAYER_COLORS.find((c) => !used.has(c)) ?? PLAYER_COLORS[0];
};

export type Team = "hiders" | "seekers";
export const TEAMS: readonly Team[] = ["hiders", "seekers"];

export interface Member {
    uid: string;
    name: string;
    color: string;
    team: Team | null;
    online: boolean;
    joinedAt: number;
    lastSeen: number;
}

export interface RoomData {
    id: string;
    host: string;
    createdAt: number;
    /** Sorted by join time */
    members: Member[];
}

const num = (value: unknown): number =>
    typeof value === "number" && Number.isFinite(value) ? value : 0;

/**
 * The room as stored in the database, checked field by field. Entries that
 * don't fit (the rules should prevent them) are left out instead of failing.
 */
export const parseRoom = (id: string, value: unknown): RoomData | null => {
    if (!value || typeof value !== "object") return null;
    const { meta, members } = value as Record<string, unknown>;
    if (!meta || typeof meta !== "object") return null;
    const { host, createdAt } = meta as Record<string, unknown>;
    if (typeof host !== "string") return null;

    const list: Member[] = [];
    if (members && typeof members === "object") {
        for (const [uid, raw] of Object.entries(members)) {
            const profile = parseProfile(raw);
            if (!profile) continue;
            const m = raw as Record<string, unknown>;
            list.push({
                uid,
                ...profile,
                team: TEAMS.includes(m.team as Team) ? (m.team as Team) : null,
                online: m.online === true,
                joinedAt: num(m.joinedAt),
                lastSeen: num(m.lastSeen),
            });
        }
    }
    list.sort((a, b) => a.joinedAt - b.joinedAt || a.uid.localeCompare(b.uid));

    return { id, host, createdAt: num(createdAt), members: list };
};
