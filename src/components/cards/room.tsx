import { useStore } from "@nanostores/react";
import { LocateFixed, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";
import { hiderMode, isLoading } from "@/lib/context";
import {
    answerFailed,
    hiderPosition,
    relocate,
    roomCardState,
    roomGame,
    roomQuestions,
    sendAnswer,
    sendBlocked,
    sendQuestion,
} from "@/lib/room-game";

/** The question's state in the game room ("none" outside a room) */
export const useRoomCardState = (questionKey: number) =>
    roomCardState(useStore(roomGame), useStore(roomQuestions), questionKey);

/**
 * Whether the answer controls of a card are locked. In a room only the hiders
 * set the answer of the question waiting for them; elsewhere as in a solo
 * game (unlocked question, not in hider mode).
 */
export const useAnswerLocked = (questionKey: number, unlocked: boolean) => {
    const state = useRoomCardState(questionKey);
    const $hiderMode = useStore(hiderMode);
    const $isLoading = useStore(isLoading);
    if ($isLoading) return true;
    if (state === "answering") return false;
    if (state === "pending" || state === "answered") return true;
    return !!$hiderMode || !unlocked;
};

const PositionNote = () => {
    const g = useT().mobile.room.game;
    const position = useStore(hiderPosition);
    switch (position.status) {
        case "locating":
            return <>{g.locating}</>;
        case "gps":
            return <>{g.fromGps(Math.round(position.accuracy))}</>;
        case "pin":
            return <>{g.pin[position.reason]}</>;
        default:
            return null;
    }
};

/** Room actions and state under a question card (nothing outside a room) */
export const RoomCardBar = ({ questionKey }: { questionKey: number }) => {
    const t = useT();
    const g = t.mobile.room.game;
    const game = useStore(roomGame);
    const info = useStore(roomQuestions);
    const failed = useStore(answerFailed);
    const $isLoading = useStore(isLoading);
    const state = roomCardState(game, info, questionKey);
    if (!game || state === "none") return null;

    const id = info?.ids.get(questionKey);
    const asked = game.room.questions.find((q) => q.id === id);
    const nameOf = (uid: string | undefined) =>
        game.room.members.find((m) => m.uid === uid)?.name ?? g.someone;

    const box = "mx-2 mt-2 flex flex-col gap-2 rounded-md border p-3 text-sm";

    if (state === "draft") {
        if (game.team !== "seekers") return null;
        const blocked = sendBlocked(game);
        return (
            <div className={box}>
                <Button
                    className="h-11 font-bold"
                    disabled={!!blocked || $isLoading}
                    onClick={() => void sendQuestion(questionKey)}
                >
                    <Send className="size-4" />
                    {g.send}
                </Button>
                {blocked && (
                    <p className="text-muted-foreground">
                        {g.blocked[blocked]}
                    </p>
                )}
            </div>
        );
    }

    if (state === "pending") {
        return (
            <div className={box} role="status">
                <p className="font-semibold">{g.waiting}</p>
                <p className="text-muted-foreground">
                    {g.askedBy(nameOf(asked?.by))}
                </p>
            </div>
        );
    }

    if (state === "answering") {
        return (
            <div className={`${box} border-primary`}>
                <p className="font-semibold">{g.answerTitle}</p>
                <p className="text-muted-foreground">
                    {failed ? g.answerFailed : g.answerHint} <PositionNote />
                </p>
                <div className="flex gap-2">
                    <Button
                        className="h-11 flex-1 font-bold"
                        disabled={$isLoading}
                        onClick={() => void sendAnswer(questionKey)}
                    >
                        <Send className="size-4" />
                        {g.sendAnswer}
                    </Button>
                    <Button
                        variant="outline"
                        className="h-11"
                        onClick={relocate}
                        aria-label={g.relocate}
                        title={g.relocate}
                    >
                        <LocateFixed className="size-4" />
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <p className="mx-2 mt-2 text-sm text-muted-foreground">
            {asked?.answer ? g.answeredBy(nameOf(asked.answer.by)) : g.answered}
        </p>
    );
};
