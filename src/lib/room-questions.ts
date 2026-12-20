/**
 * Game rooms: turning the room's questions into the local question list and
 * back. Pure functions (tested); the live part is in lib/room.ts.
 */
import { type Question, questionSchema } from "@/maps/schema";

import type { RoomData } from "./room-model";

/** The fields of each question type that hold the hiders' answer */
export const ANSWER_FIELDS = {
    radius: ["within"],
    thermometer: ["warmer"],
    tentacles: ["location"],
    matching: ["same", "lengthComparison"],
    measuring: ["hiderCloser"],
} as const satisfies Record<Question["id"], readonly string[]>;

/** A question from its stored JSON, or null when it doesn't validate */
export const parseQuestionText = (text: string): Question | null => {
    try {
        const result = questionSchema.safeParse(JSON.parse(text));
        return result.success ? result.data : null;
    } catch {
        return null;
    }
};

/** The JSON stored for a sent question or an answer: locked, no view state */
export const questionText = (question: Question): string =>
    JSON.stringify({
        ...question,
        data: {
            ...question.data,
            drag: false,
            collapsed: false,
            hidden: false,
        },
    });

/** Copy only the answer from the hiders' version onto the asked question */
export const withAnswer = (question: Question, answer: Question): Question => {
    if (answer.id !== question.id) return question;
    const data: Record<string, unknown> = { ...question.data };
    for (const field of ANSWER_FIELDS[question.id]) {
        const value = (answer.data as Record<string, unknown>)[field];
        if (value !== undefined) data[field] = value;
    }
    return { ...question, data } as Question;
};

export interface LocalQuestions {
    /** Room questions (locked) in asking order, then this phone's drafts */
    list: Question[];
    /** Keys of asked questions without an answer yet */
    pendingKeys: Set<number>;
    /** Question key → the room's question id, for the asked ones */
    ids: Map<number, string>;
}

/**
 * The question list a player sees: every question asked in the room, with
 * the answer once there is one, followed by the drafts on this phone. View
 * state (collapsed, hidden) is kept from the current list; so is the answer
 * of an unanswered question, which the hiders work out and may change here.
 */
export const localQuestions = (
    room: Pick<RoomData, "questions">,
    current: Question[],
): LocalQuestions => {
    const byKey = new Map(current.map((q) => [q.key, q]));
    const list: Question[] = [];
    const pendingKeys = new Set<number>();
    const ids = new Map<number, string>();

    for (const asked of room.questions) {
        let question = parseQuestionText(asked.text);
        if (!question || ids.has(question.key)) continue;
        const mine = byKey.get(question.key);
        if (asked.answer) {
            const answer = parseQuestionText(asked.answer.text);
            if (answer) question = withAnswer(question, answer);
        } else {
            pendingKeys.add(question.key);
            if (mine) question = withAnswer(question, mine);
        }
        question.data.drag = false;
        if (mine) {
            question.data.collapsed = mine.data.collapsed;
            question.data.hidden = mine.data.hidden;
        }
        ids.set(question.key, asked.id);
        list.push(question);
    }

    for (const draft of current) {
        if (!ids.has(draft.key) && draft.data.drag) list.push(draft);
    }
    return { list, pendingKeys, ids };
};

/**
 * The host's game as stored for the room: everything a share link holds
 * except the questions (asked live) and presets (kept per phone).
 */
export const setupText = (hidingZone: Record<string, any>): string => {
    const game = structuredClone(hidingZone);
    delete game.presets;
    delete game.questions;
    if (game.properties) {
        delete game.properties.questions;
        delete game.properties.presets;
    }
    return JSON.stringify(game);
};
