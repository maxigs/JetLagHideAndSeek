/**
 * Game rooms (live): create, join by invite link, rejoin after a reload,
 * presence, teams. The state lives in nanostores atoms like the rest of the
 * app; the Room tab (components/RoomPanel.tsx) shows it.
 */
import { persistentAtom } from "@nanostores/persistent";
import { atom } from "nanostores";
import { toast } from "react-toastify";

import { getMessages } from "@/i18n";
import { hidingZone } from "@/lib/context";
import {
    connectFirebase,
    firebaseConfigured,
    type FirebaseConnection,
} from "@/lib/firebase";
import { mobileTab } from "@/lib/mobile";
import {
    isRoomId,
    newRoomId,
    parseProfile,
    parseRoom,
    type PlayerProfile,
    ROOM_URL_PARAM,
    type RoomData,
    roomIdFromSearch,
    type Team,
} from "@/lib/room-model";
import { setupText } from "@/lib/room-questions";

/** Name and colour, entered once and remembered on this device */
export const playerProfile = persistentAtom<PlayerProfile | undefined>(
    "playerProfile",
    undefined,
    {
        encode: JSON.stringify,
        decode: (value) => {
            try {
                return parseProfile(JSON.parse(value)) ?? undefined;
            } catch {
                return undefined;
            }
        },
    },
);

/** The room this device is in; rejoined after a reload */
export const savedRoomId = persistentAtom<string | undefined>(
    "roomId",
    undefined,
    {
        encode: (value) => value ?? "",
        decode: (value) => (isRoomId(value) ? value : undefined),
    },
);

export type RoomError = "notFound" | "closed" | "failed";

export type RoomState =
    | { status: "idle" }
    | { status: "connecting"; roomId: string }
    | { status: "joined"; room: RoomData; uid: string }
    | { status: "error"; error: RoomError; detail?: string };

export const roomState = atom<RoomState>({ status: "idle" });

/** A room from an invite link, waiting for the player to tap Join */
export const pendingInvite = atom<string | null>(null);

const messages = () => getMessages().mobile.room;

const describe = (error: unknown): string =>
    error instanceof Error ? error.message : String(error);

const isPermissionDenied = (error: unknown): boolean =>
    /permission[_ ]denied/i.test(describe(error)) ||
    /permission/i.test(String((error as { code?: unknown })?.code ?? ""));

const memberPath = (roomId: string, uid: string) =>
    `rooms/${roomId}/members/${uid}`;

/** The room being watched, and how to stop watching it */
let current: { roomId: string; fb: FirebaseConnection } | null = null;
let stopWatching: (() => void) | null = null;

/** Database access for the room this device is in (lib/room-game.ts) */
export const roomConnection = () =>
    current ? { ...current.fb, roomId: current.roomId } : null;

const stop = () => {
    stopWatching?.();
    stopWatching = null;
    current = null;
};

const fail = (error: RoomError, detail?: string) => {
    stop();
    savedRoomId.set(undefined);
    roomState.set({ status: "error", error, detail });
};

/** Follow the room live and keep this player's online flag up to date */
const watch = (roomId: string, fb: FirebaseConnection) => {
    stop();
    current = { roomId, fb };
    const { api, db, uid } = fb;
    const meRef = api.ref(db, memberPath(roomId, uid));

    const offRoom = api.onValue(
        api.ref(db, `rooms/${roomId}`),
        (snapshot) => {
            const room = parseRoom(roomId, snapshot.val());
            if (!room || !room.members.some((m) => m.uid === uid)) {
                // Deleted by the host (or we are no longer a member)
                fail("closed");
                return;
            }
            roomState.set({ status: "joined", room, uid });
        },
        // Reading is only allowed for members: an error means the same
        () => fail("closed"),
    );

    // Online while connected; the server marks us offline when we drop
    const offConnected = api.onValue(
        api.ref(db, ".info/connected"),
        (snapshot) => {
            if (snapshot.val() !== true) return;
            api.onDisconnect(meRef)
                .update({ online: false, lastSeen: api.serverTimestamp() })
                .then(() =>
                    api.update(meRef, {
                        online: true,
                        lastSeen: api.serverTimestamp(),
                    }),
                )
                .catch(() => {});
        },
    );

    stopWatching = () => {
        offRoom();
        offConnected();
        api.onDisconnect(meRef)
            .cancel()
            .catch(() => {});
    };
};

/** Join (fresh: from an invite) or rejoin (after a reload) a room */
const enter = async (roomId: string, fresh: boolean) => {
    const profile = playerProfile.get();
    if (!profile) return;
    roomState.set({ status: "connecting", roomId });
    try {
        const fb = await connectFirebase();
        const { api, db, uid } = fb;
        await api.update(api.ref(db, memberPath(roomId, uid)), {
            name: profile.name,
            color: profile.color,
            online: true,
            lastSeen: api.serverTimestamp(),
            ...(fresh ? { joinedAt: api.serverTimestamp() } : {}),
        });
        savedRoomId.set(roomId);
        watch(roomId, fb);
    } catch (error) {
        if (isPermissionDenied(error)) {
            // The rules only let players join rooms that exist
            fail(fresh ? "notFound" : "closed");
        } else {
            fail("failed", describe(error));
        }
    }
};

export const createRoom = async () => {
    const profile = playerProfile.get();
    if (!profile) return;
    const roomId = newRoomId();
    roomState.set({ status: "connecting", roomId });
    try {
        const fb = await connectFirebase();
        const { api, db, uid } = fb;
        const now = api.serverTimestamp();
        await api.set(api.ref(db, `rooms/${roomId}`), {
            meta: { host: uid, createdAt: now },
            // The host's current play area and settings start the room
            game: { status: "lobby", setup: setupText(hidingZone.get()) },
            members: {
                [uid]: {
                    name: profile.name,
                    color: profile.color,
                    online: true,
                    joinedAt: now,
                    lastSeen: now,
                },
            },
        });
        savedRoomId.set(roomId);
        watch(roomId, fb);
    } catch (error) {
        fail("failed", describe(error));
    }
};

export const joinInvite = () => {
    const roomId = pendingInvite.get();
    if (!roomId) return;
    pendingInvite.set(null);
    void enter(roomId, true);
};

export const dismissInvite = () => pendingInvite.set(null);

export const dismissRoomError = () => roomState.set({ status: "idle" });

/** Leave the room (players other than the host) */
export const leaveRoom = async () => {
    const left = current;
    stop();
    savedRoomId.set(undefined);
    roomState.set({ status: "idle" });
    if (!left) return;
    const { api, db, uid } = left.fb;
    await api.remove(api.ref(db, memberPath(left.roomId, uid))).catch(() => {});
};

/** Delete the room for everyone (host only) */
export const deleteRoom = async () => {
    const room = current;
    if (!room) return;
    const { api, db } = room.fb;
    // Stop first, so our own listener doesn't report "closed by the host"
    stop();
    try {
        await api.remove(api.ref(db, `rooms/${room.roomId}`));
        savedRoomId.set(undefined);
        roomState.set({ status: "idle" });
    } catch (error) {
        watch(room.roomId, room.fb);
        toast.error(messages().errors.failed(describe(error)));
    }
};

/** Put a player into a team, or take them out (host only) */
export const setTeam = async (uid: string, team: Team | null) => {
    if (!current) return;
    const { api, db } = current.fb;
    try {
        await api.set(
            api.ref(db, `${memberPath(current.roomId, uid)}/team`),
            team,
        );
    } catch (error) {
        toast.error(messages().errors.failed(describe(error)));
    }
};

/** Save name and colour; also in the room, if we are in one */
export const updateProfile = async (profile: PlayerProfile) => {
    playerProfile.set(profile);
    if (!current) return;
    const { api, db, uid } = current.fb;
    try {
        await api.update(api.ref(db, memberPath(current.roomId, uid)), {
            name: profile.name,
            color: profile.color,
        });
    } catch (error) {
        toast.error(messages().errors.failed(describe(error)));
    }
};

const isPhoneLayout = () => window.matchMedia("(max-width: 767px)").matches;

let started = false;

/**
 * Once per page load: pick up an invite link (?room=…) and rejoin the room
 * this device was in before the reload.
 */
export const startRooms = () => {
    if (started || typeof window === "undefined") return;
    started = true;

    const invite = roomIdFromSearch(window.location.search);
    if (invite) {
        const url = new URL(window.location.href);
        url.searchParams.delete(ROOM_URL_PARAM);
        window.history.replaceState(window.history.state, "", url);

        if (!firebaseConfigured) {
            toast.info(messages().notConfigured);
        } else {
            if (!isPhoneLayout()) toast.info(messages().errors.desktopInvite);
            if (invite !== savedRoomId.get()) pendingInvite.set(invite);
            mobileTab.set("room");
        }
    }

    const saved = savedRoomId.get();
    if (firebaseConfigured && saved) void enter(saved, false);
};
