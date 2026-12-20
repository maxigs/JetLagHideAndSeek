/**
 * Game rooms, the game itself: the host's play area and settings, starting
 * and ending a game, seekers sending questions, hiders answering them.
 *
 * The room's questions are mirrored into the normal question list (locked),
 * so the cards and the map work as in a solo game. The hiders' position is
 * only used on their own phone to work out answers and is never uploaded.
 */
import { persistentAtom } from "@nanostores/persistent";
import { atom, computed } from "nanostores";
import { toast } from "react-toastify";

import { getMessages } from "@/i18n";
import {
    hiderMode,
    hidingZone,
    leafletMapContext,
    questionModified,
    questions,
} from "@/lib/context";
import { applyGameText } from "@/lib/game-file";
import { roomConnection, roomState, savedRoomId } from "@/lib/room";
import {
    MAX_QUESTION_LENGTH,
    MAX_SETUP_LENGTH,
    newQuestionId,
    type RoomData,
    type Team,
    teamOf,
} from "@/lib/room-model";
import {
    type LocalQuestions,
    localQuestions,
    questionText,
    setupText,
    withAnswer,
} from "@/lib/room-questions";
import type { Question } from "@/maps/schema";

const messages = () => getMessages().mobile.room;

const describe = (error: unknown): string =>
    error instanceof Error ? error.message : String(error);

/** This player's view of the room game, or null outside a room */
export interface RoomGame {
    room: RoomData;
    uid: string;
    team: Team | null;
    isHost: boolean;
    playing: boolean;
}

export const roomGame = computed(roomState, (state): RoomGame | null => {
    if (state.status !== "joined") return null;
    const { room, uid } = state;
    return {
        room,
        uid,
        team: teamOf(room, uid),
        isHost: room.host === uid,
        playing: room.status === "playing",
    };
});

/** Which local questions are the room's (and which are still unanswered) */
export const roomQuestions = atom<LocalQuestions | null>(null);

/**
 * Questions the map leaves out: unanswered ones (no answer to cut with yet),
 * and for hiders all of them (their map shows only their own spot).
 */
export const mapHiddenQuestionKeys = computed(
    [roomGame, roomQuestions],
    (game, info): Set<number> => {
        if (!game || !info) return new Set();
        if (game.team === "hiders") return new Set(info.ids.keys());
        return info.pendingKeys;
    },
);

export type RoomCardState =
    /** Not in a room */
    | "none"
    /** A seeker's question that is not sent yet */
    | "draft"
    /** Sent, waiting for the hiders */
    | "pending"
    /** Sent and waiting, on a hider's phone: they answer it */
    | "answering"
    | "answered";

export const roomCardState = (
    game: RoomGame | null,
    info: LocalQuestions | null,
    key: number,
): RoomCardState => {
    if (!game || !info) return "none";
    if (!info.ids.has(key)) return "draft";
    if (!info.pendingKeys.has(key)) return "answered";
    return game.team === "hiders" && game.playing ? "answering" : "pending";
};

/** Why a seeker can't send a draft right now (null: they can) */
export const sendBlocked = (
    game: RoomGame | null,
): "notSeeker" | "notPlaying" | "waiting" | null => {
    if (!game) return null;
    if (game.team !== "seekers") return "notSeeker";
    if (!game.playing) return "notPlaying";
    if (game.room.pending) return "waiting";
    return null;
};

// ---------------------------------------------------------------------------
// The solo game is kept while in a room and comes back on leaving

const soloBackup = persistentAtom<string>("roomSoloBackup", "");

/** Returns whether a new backup was made (a fresh entry, not a rejoin) */
const backupSoloGame = (): boolean => {
    if (soloBackup.get()) return false;
    soloBackup.set(
        JSON.stringify({
            game: JSON.stringify(hidingZone.get()),
            hiderMode: hiderMode.get(),
        }),
    );
    return true;
};

const restoreSoloGame = () => {
    const text = soloBackup.get();
    if (!text) return;
    soloBackup.set("");
    try {
        const backup = JSON.parse(text) as {
            game: string;
            hiderMode: ReturnType<typeof hiderMode.get>;
        };
        applyGameText(backup.game, { questions: true, presets: false });
        hiderMode.set(backup.hiderMode ?? false);
    } catch (error) {
        console.warn("Solo game not restored:", error);
    }
};

// ---------------------------------------------------------------------------
// Questions: room → local list

const sameJson = (a: unknown, b: unknown) =>
    JSON.stringify(a) === JSON.stringify(b);

const syncQuestions = (room: RoomData) => {
    const info = localQuestions(room, questions.get());
    roomQuestions.set(info);
    if (!sameJson(info.list, questions.get())) questions.set(info.list);
};

// ---------------------------------------------------------------------------
// Play area and settings: host → everyone

let appliedSetup: string | null = null;
let setupTimer: ReturnType<typeof setTimeout> | undefined;

const applySetup = (room: RoomData, force = false) => {
    if (!room.setup || (!force && room.setup === appliedSetup)) return;
    appliedSetup = room.setup;
    applyGameText(room.setup, { questions: false, presets: false });
};

/** The host's settings changed: store them for the room (lobby only) */
const publishSetup = () => {
    clearTimeout(setupTimer);
    setupTimer = setTimeout(() => {
        const game = roomGame.get();
        const connection = roomConnection();
        if (!game?.isHost || game.playing || !connection) return;
        const text = setupText(hidingZone.get());
        if (text === game.room.setup) return;
        if (text.length > MAX_SETUP_LENGTH) {
            toast.error(messages().game.setupTooLarge, {
                toastId: "setup-too-large",
            });
            return;
        }
        const { api, db, roomId } = connection;
        api.set(api.ref(db, `rooms/${roomId}/game/setup`), text).catch(
            (error) => toast.error(messages().errors.failed(describe(error))),
        );
    }, 800);
};

// ---------------------------------------------------------------------------
// Alerts: banner, vibration and a short sound (only while the app is open)

let audio: AudioContext | null = null;

const beep = () => {
    try {
        audio ??= new AudioContext();
        void audio.resume();
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.2, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.4);
        osc.connect(gain).connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + 0.4);
    } catch {
        // No sound (blocked until the first tap, or not supported)
    }
};

const alertPlayer = (text: string) => {
    toast.info(text, { autoClose: 6000 });
    navigator.vibrate?.([200, 100, 200]);
    beep();
};

const questionTitle = (question: Question | undefined) =>
    question ? getMessages().questions.titles[question.id] : "";

/** Questions and answers already known, so only new ones raise an alert */
let seen: { roomId: string; asked: Set<string>; answered: Set<string> } | null =
    null;

const alertNews = (game: RoomGame) => {
    const { room } = game;
    const fresh = !seen || seen.roomId !== room.id;
    if (fresh)
        seen = { roomId: room.id, asked: new Set(), answered: new Set() };
    const known = seen!;
    const list = questions.get();
    const find = (id: string) => {
        const key = [...(roomQuestions.get()?.ids ?? [])].find(
            ([, qid]) => qid === id,
        )?.[0];
        return list.find((q) => q.key === key);
    };
    for (const asked of room.questions) {
        if (!known.asked.has(asked.id)) {
            known.asked.add(asked.id);
            if (!fresh && game.team === "hiders" && !asked.answer) {
                alertPlayer(
                    messages().game.newQuestion(questionTitle(find(asked.id))),
                );
            }
        }
        if (asked.answer && !known.answered.has(asked.id)) {
            known.answered.add(asked.id);
            if (!fresh && game.team !== "hiders") {
                alertPlayer(
                    messages().game.newAnswer(questionTitle(find(asked.id))),
                );
            }
        }
    }
};

// ---------------------------------------------------------------------------
// Hiders: work out the answer from their position (on this phone only)

export type HiderPosition =
    | { status: "idle" }
    | { status: "locating" }
    | { status: "gps"; accuracy: number; at: number }
    | { status: "pin"; reason: "denied" | "unavailable" | "moved" };

export const hiderPosition = atom<HiderPosition>({ status: "idle" });

/** The answer could not be worked out (map data missing): hiders pick it */
export const answerFailed = atom(false);

let locatedFor: string | null = null;
/** Set while this module moves the pin, so a move by hand can be told apart */
let movingPin = false;

const setPin = (latitude: number, longitude: number) => {
    movingPin = true;
    hiderMode.set({ latitude, longitude });
    movingPin = false;
};

const locate = () => {
    if (!("geolocation" in navigator)) {
        usePin("unavailable");
        return;
    }
    hiderPosition.set({ status: "locating" });
    navigator.geolocation.getCurrentPosition(
        (position) => {
            hiderPosition.set({
                status: "gps",
                accuracy: position.coords.accuracy,
                at: position.timestamp,
            });
            setPin(position.coords.latitude, position.coords.longitude);
        },
        (error) =>
            usePin(
                error.code === error.PERMISSION_DENIED
                    ? "denied"
                    : "unavailable",
            ),
        { enableHighAccuracy: true, timeout: 20_000, maximumAge: 15_000 },
    );
};

/** No GPS: the hiders drag the green pin to their spot instead */
const usePin = (reason: "denied" | "unavailable") => {
    hiderPosition.set({ status: "pin", reason });
    if (hiderMode.get() === false) {
        const center = leafletMapContext.get()?.getCenter();
        setPin(center?.lat ?? 0, center?.lng ?? 0);
    } else {
        void computeAnswer();
    }
};

/** Ask for the GPS position again (button on the card) */
export const relocate = () => locate();

let computing = 0;

/** Fill in the unanswered question's answer from the hiders' position */
const computeAnswer = async () => {
    const game = roomGame.get();
    const info = roomQuestions.get();
    if (game?.team !== "hiders" || !game.playing || !info) return;
    const key = [...info.pendingKeys][0];
    const question = questions.get().find((q) => q.key === key);
    if (!question || hiderMode.get() === false) return;

    const run = ++computing;
    try {
        const { hiderifyQuestion } = await import("@/maps");
        const copy = structuredClone(question);
        copy.data.drag = true;
        await hiderifyQuestion(copy);
        if (run !== computing) return;
        const answered = withAnswer(question, copy);
        Object.assign(question.data, answered.data, { drag: false });
        answerFailed.set(false);
        questionModified();
    } catch (error) {
        console.warn("Answer not worked out:", error);
        if (run === computing) answerFailed.set(true);
    }
};

// ---------------------------------------------------------------------------
// Actions

const connectionOrToast = () => {
    const connection = roomConnection();
    if (!connection) toast.error(messages().errors.failed("offline"));
    return connection;
};

export const startGame = async () => {
    const game = roomGame.get();
    const connection = connectionOrToast();
    if (!game?.isHost || !connection) return;
    const { api, db, roomId } = connection;
    clearTimeout(setupTimer);
    try {
        await api.update(api.ref(db, `rooms/${roomId}`), {
            "game/status": "playing",
            "game/startedAt": api.serverTimestamp(),
            "game/pending": null,
            "game/setup": setupText(hidingZone.get()),
            questions: null,
        });
    } catch (error) {
        toast.error(messages().errors.failed(describe(error)));
    }
};

export const endGame = async () => {
    const game = roomGame.get();
    const connection = connectionOrToast();
    if (!game?.isHost || !connection) return;
    const { api, db, roomId } = connection;
    try {
        await api.update(api.ref(db, `rooms/${roomId}/game`), {
            status: "lobby",
            pending: null,
        });
    } catch (error) {
        toast.error(messages().errors.failed(describe(error)));
    }
};

/** Send a draft to the hiders (seekers, one question at a time) */
export const sendQuestion = async (key: number) => {
    const game = roomGame.get();
    const connection = connectionOrToast();
    const draft = questions.get().find((q) => q.key === key);
    if (!game || !connection || !draft || sendBlocked(game)) return;
    const text = questionText(draft);
    if (text.length > MAX_QUESTION_LENGTH) {
        toast.error(messages().game.questionTooLarge);
        return;
    }
    const { api, db, roomId } = connection;
    const id = newQuestionId();
    try {
        await api.update(api.ref(db, `rooms/${roomId}`), {
            [`questions/${id}`]: {
                text,
                by: game.uid,
                at: api.serverTimestamp(),
            },
            "game/pending": id,
        });
    } catch (error) {
        // Refused (someone else was faster): keep the draft
        if (!questions.get().some((q) => q.key === key)) {
            draft.data.drag = true;
            questions.set([...questions.get(), draft]);
        }
        toast.error(messages().game.sendFailed(describe(error)));
    }
};

/** Send the answer shown on the card (hiders) */
export const sendAnswer = async (key: number) => {
    const game = roomGame.get();
    const connection = connectionOrToast();
    const info = roomQuestions.get();
    const question = questions.get().find((q) => q.key === key);
    const id = info?.ids.get(key);
    if (game?.team !== "hiders" || !connection || !question || !id) return;
    const { api, db, roomId } = connection;
    try {
        await api.update(api.ref(db, `rooms/${roomId}`), {
            [`questions/${id}/answer`]: {
                text: questionText(question),
                by: game.uid,
                at: api.serverTimestamp(),
            },
            "game/pending": null,
        });
    } catch (error) {
        toast.error(messages().game.sendFailed(describe(error)));
    }
};

// ---------------------------------------------------------------------------
// Wiring

let startedGame = false;
let lastRoomId: string | null = null;
let lastStatus: string | null = null;

const onRoom = (game: RoomGame | null) => {
    if (!game) {
        lastRoomId = null;
        lastStatus = null;
        appliedSetup = null;
        roomQuestions.set(null);
        hiderPosition.set({ status: "idle" });
        locatedFor = null;
        return;
    }
    const { room } = game;

    if (room.id !== lastRoomId) {
        // Entered a room (or rejoined after a reload). On a fresh entry the
        // solo game's questions go into the backup, not into the room.
        if (backupSoloGame()) questions.set([]);
        lastRoomId = room.id;
        appliedSetup = null;
    }
    const started = room.status === "playing" && lastStatus !== "playing";
    lastStatus = room.status;

    if (!game.isHost) applySetup(room, started);
    syncQuestions(room);
    alertNews(game);

    if (game.team === "hiders") {
        // GPS at the start of the game and whenever a question comes in
        const needFix = game.playing ? (room.pending ?? "start") : null;
        if (needFix && needFix !== locatedFor) {
            locatedFor = needFix;
            locate();
        }
    } else if (hiderMode.get() !== false) {
        // Seekers never have a hider position
        hiderMode.set(false);
    }
};

/** Once per page load, before startRooms() */
export const startRoomGame = () => {
    if (startedGame || typeof window === "undefined") return;
    startedGame = true;

    roomGame.subscribe(onRoom);

    // Leaving the room (or losing it) brings the solo game back
    roomState.subscribe((state) => {
        // (not while a reload is still rejoining the saved room)
        if (
            (state.status === "idle" || state.status === "error") &&
            !savedRoomId.get()
        ) {
            restoreSoloGame();
        }
    });

    // A room question removed or changed on this phone comes back
    questions.listen(() => {
        const game = roomGame.get();
        if (game) syncQuestions(game.room);
    });

    // New hider position (GPS or dragged pin): work the answer out again
    hiderMode.listen(() => {
        const game = roomGame.get();
        if (game?.team !== "hiders" || !game.playing) return;
        if (!movingPin) hiderPosition.set({ status: "pin", reason: "moved" });
        if (game.room.pending) void computeAnswer();
    });

    hidingZone.listen(() => {
        if (roomGame.get()?.isHost) publishSetup();
    });
};
