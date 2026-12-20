import { describe, expect, test } from "vitest";

import {
    canStart,
    isQuestionId,
    newQuestionId,
    parseRoom,
    type RoomQuestion,
    teamOf,
} from "@/lib/room-model";
import {
    localQuestions,
    parseQuestionText,
    questionText,
    setupText,
    withAnswer,
} from "@/lib/room-questions";
import { type Question, questionSchema } from "@/maps/schema";

const radius = (key: number, extra: Record<string, unknown> = {}): Question =>
    questionSchema.parse({
        id: "radius",
        key,
        data: { lat: 50, lng: 8, radius: 5, ...extra },
    });

const asked = (
    id: string,
    question: Question,
    at: number,
    answer?: Question,
): RoomQuestion => ({
    id,
    text: questionText(question),
    by: "seeker",
    at,
    answer: answer
        ? { text: questionText(answer), by: "hider", at: at + 1 }
        : null,
});

describe("questions in a room", () => {
    test("are stored locked, without view state", () => {
        const q = radius(1, { drag: true, collapsed: true, hidden: true });
        const stored = parseQuestionText(questionText(q));
        expect(stored?.data).toMatchObject({
            drag: false,
            collapsed: false,
            hidden: false,
        });
        expect(parseQuestionText("{not json")).toBeNull();
        expect(parseQuestionText('{"id":"nope"}')).toBeNull();
    });

    test("take only the answer from the hiders", () => {
        const q = radius(1, { within: true });
        // A changed radius in the hiders' copy must not change the question
        const answer = radius(1, { within: false, radius: 99 });
        const merged = withAnswer(q, answer);
        expect(merged.data).toMatchObject({ within: false, radius: 5 });
    });

    test("matching answers carry both fields", () => {
        const q = questionSchema.parse({
            id: "matching",
            key: 2,
            data: { lat: 1, lng: 2, type: "same-length-station" },
        });
        const answer = structuredClone(q);
        Object.assign(answer.data, {
            same: false,
            lengthComparison: "longer",
        });
        expect(withAnswer(q, answer).data).toMatchObject({
            same: false,
            lengthComparison: "longer",
        });
    });

    test("become the local list: asked ones first, then drafts", () => {
        const answered = radius(1, { within: true });
        const pending = radius(2);
        const draft = radius(3, { drag: true });
        const room = {
            questions: [
                asked("bbbbbbbbbbbb", pending, 20),
                asked(
                    "aaaaaaaaaaaa",
                    answered,
                    10,
                    radius(1, { within: false }),
                ),
                { ...asked("cccccccccccc", radius(9), 30), text: "broken" },
            ].sort((a, b) => a.at - b.at),
        };
        // Local: the answered one hidden, the pending one with a hider's answer
        const current = [
            radius(1, { hidden: true }),
            radius(2, { within: false }),
            draft,
            radius(4, { drag: false }), // a locked solo leftover: dropped
        ];

        const { list, pendingKeys, ids } = localQuestions(room, current);
        expect(list.map((q) => q.key)).toEqual([1, 2, 3]);
        expect(list[0].data).toMatchObject({
            within: false,
            hidden: true,
            drag: false,
        });
        expect(list[1].data).toMatchObject({ within: false, drag: false });
        expect(list[2]).toBe(draft);
        expect([...pendingKeys]).toEqual([2]);
        expect(ids.get(1)).toBe("aaaaaaaaaaaa");
        expect(ids.has(3)).toBe(false);
    });

    test("a question asked twice (same key) shows once", () => {
        const q = radius(1);
        const { list } = localQuestions(
            {
                questions: [
                    asked("aaaaaaaaaaaa", q, 1),
                    asked("bbbbbbbbbbbb", q, 2),
                ],
            },
            [],
        );
        expect(list).toHaveLength(1);
    });
});

describe("room setup", () => {
    test("leaves out questions and presets", () => {
        const place = JSON.parse(
            setupText({
                type: "Feature",
                properties: { name: "X", questions: [1], presets: [2] },
                presets: [3],
                hidingRadius: 1,
            }),
        );
        expect(place).toEqual({
            type: "Feature",
            properties: { name: "X" },
            hidingRadius: 1,
        });
        const polygons = JSON.parse(
            setupText({
                type: "FeatureCollection",
                features: [],
                questions: [1],
                presets: [2],
            }),
        );
        expect(polygons).toEqual({ type: "FeatureCollection", features: [] });
    });
});

describe("room game state", () => {
    const base = {
        meta: { host: "h", createdAt: 1 },
        members: {
            h: { name: "Hana", color: "#e53935", joinedAt: 1, team: "seekers" },
            b: { name: "Bea", color: "#1e88e5", joinedAt: 2 },
        },
    };

    test("defaults to the lobby", () => {
        const room = parseRoom("Abc123Abc123Abc123Ab", base)!;
        expect(room).toMatchObject({
            status: "lobby",
            startedAt: null,
            setup: null,
            pending: null,
            questions: [],
        });
        expect(teamOf(room, "h")).toBe("seekers");
        expect(teamOf(room, "b")).toBeNull();
        expect(canStart(room)).toBe(false);
    });

    test("reads game, questions and answers", () => {
        const room = parseRoom("Abc123Abc123Abc123Ab", {
            ...base,
            members: {
                ...base.members,
                b: { ...base.members.b, team: "hiders" },
            },
            game: {
                status: "playing",
                startedAt: 5,
                setup: "{}",
                pending: "qqqqqqqqqqq2",
            },
            questions: {
                qqqqqqqqqqq2: { text: "{}", by: "h", at: 20 },
                qqqqqqqqqqq1: {
                    text: "{}",
                    by: "h",
                    at: 10,
                    answer: { text: "{}", by: "b", at: 15 },
                },
                "bad-id": { text: "{}", by: "h", at: 1 },
                qqqqqqqqqqq3: { by: "h", at: 1 },
            },
        })!;
        expect(room.status).toBe("playing");
        expect(room.pending).toBe("qqqqqqqqqqq2");
        expect(room.questions.map((q) => q.id)).toEqual([
            "qqqqqqqqqqq1",
            "qqqqqqqqqqq2",
        ]);
        expect(room.questions[0].answer?.by).toBe("b");
        expect(room.questions[1].answer).toBeNull();
        expect(canStart(room)).toBe(true);
    });

    test("question ids", () => {
        const id = newQuestionId();
        expect(isQuestionId(id)).toBe(true);
        expect(isQuestionId("short")).toBe(false);
    });
});
