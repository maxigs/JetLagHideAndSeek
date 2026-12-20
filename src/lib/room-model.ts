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

/** Lobby: host sets teams and the play area. Playing: questions are asked. */
export type GameStatus = "lobby" | "playing";

/** Largest stored game setup or question (JSON text); the rules use the same */
export const MAX_SETUP_LENGTH = 2_000_000;
export const MAX_QUESTION_LENGTH = 200_000;

export interface RoomAnswer {
    /** The answered question as JSON (only its answer fields are used) */
    text: string;
    by: string;
    at: number;
}

export interface RoomQuestion {
    id: string;
    /** The question as JSON, validated with questionSchema when used */
    text: string;
    by: string;
    at: number;
    answer: RoomAnswer | null;
}

export interface RoomData {
    id: string;
    host: string;
    createdAt: number;
    /** Sorted by join time */
    members: Member[];
    status: GameStatus;
    /** When the host last started a game */
    startedAt: number | null;
    /** Play area and settings as game JSON without questions (host only) */
    setup: string | null;
    /** The question waiting for an answer: no new one until it is answered */
    pending: string | null;
    /** Sorted by the time they were asked */
    questions: RoomQuestion[];
}

/** Question ids: random like room ids, shorter, never shown */
export const QUESTION_ID_LENGTH = 12;
export const isQuestionId = (value: unknown): value is string =>
    typeof value === "string" && /^[A-Za-z0-9]{12}$/.test(value);
export const newQuestionId = (
    random?: (bytes: Uint8Array<ArrayBuffer>) => Uint8Array,
): string => newRoomId(random).slice(0, QUESTION_ID_LENGTH);

const num = (value: unknown): number =>
    typeof value === "number" && Number.isFinite(value) ? value : 0;

const record = (value: unknown): Record<string, unknown> =>
    value && typeof value === "object"
        ? (value as Record<string, unknown>)
        : {};

const parseAnswer = (value: unknown): RoomAnswer | null => {
    const { text, by, at } = record(value);
    return typeof text === "string" && typeof by === "string"
        ? { text, by, at: num(at) }
        : null;
};

const parseQuestions = (value: unknown): RoomQuestion[] => {
    const list: RoomQuestion[] = [];
    for (const [id, raw] of Object.entries(record(value))) {
        const { text, by, at, answer } = record(raw);
        if (!isQuestionId(id) || typeof text !== "string") continue;
        if (typeof by !== "string") continue;
        list.push({ id, text, by, at: num(at), answer: parseAnswer(answer) });
    }
    return list.sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
};

/**
 * The room as stored in the database, checked field by field. Entries that
 * don't fit (the rules should prevent them) are left out instead of failing.
 */
export const parseRoom = (id: string, value: unknown): RoomData | null => {
    if (!value || typeof value !== "object") return null;
    const { meta, members, game, questions } = value as Record<string, unknown>;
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

    const { status, startedAt, setup, pending } = record(game);
    return {
        id,
        host,
        createdAt: num(createdAt),
        members: list,
        status: status === "playing" ? "playing" : "lobby",
        startedAt: typeof startedAt === "number" ? startedAt : null,
        setup: typeof setup === "string" ? setup : null,
        pending: isQuestionId(pending) ? pending : null,
        questions: parseQuestions(questions),
    };
};

/** The team of a player in the room, or null (no team, or not in the room) */
export const teamOf = (room: RoomData, uid: string): Team | null =>
    room.members.find((m) => m.uid === uid)?.team ?? null;

/** A game needs at least one hider and one seeker */
export const canStart = (room: RoomData): boolean =>
    room.members.some((m) => m.team === "hiders") &&
    room.members.some((m) => m.team === "seekers");
