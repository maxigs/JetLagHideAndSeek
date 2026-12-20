import { useStore } from "@nanostores/react";
import { Crown, Flag, Pencil, Play, Share2, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { encode } from "uqr";

import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";
import { firebaseConfigured } from "@/lib/firebase";
import {
    createRoom,
    deleteRoom,
    dismissInvite,
    dismissRoomError,
    joinInvite,
    leaveRoom,
    pendingInvite,
    playerProfile,
    roomState,
    setTeam,
    updateProfile,
} from "@/lib/room";
import { endGame, startGame } from "@/lib/room-game";
import {
    canStart,
    cleanName,
    inviteUrl,
    type Member,
    NAME_MAX_LENGTH,
    pickColor,
    PLAYER_COLORS,
    type PlayerProfile,
    type RoomData,
    type Team,
    teamOf,
    TEAMS,
} from "@/lib/room-model";
import { cn, shareOrFallback } from "@/lib/utils";

const card = "flex flex-col gap-3 rounded-lg border bg-card p-4";

/** QR code drawn as one SVG path (black on white, so every scanner reads it) */
const QrCode = ({ text, label }: { text: string; label: string }) => {
    const { size, path } = useMemo(() => {
        const qr = encode(text, { ecc: "M", border: 2 });
        let d = "";
        qr.data.forEach((row, y) =>
            row.forEach((dark, x) => {
                if (dark) d += `M${x} ${y}h1v1h-1z`;
            }),
        );
        return { size: qr.size, path: d };
    }, [text]);
    return (
        <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={label}
            className="mx-auto size-52 rounded-md"
            shapeRendering="crispEdges"
        >
            <rect width={size} height={size} fill="#ffffff" />
            <path d={path} fill="#000000" />
        </svg>
    );
};

const ColorDot = ({
    color,
    className,
}: {
    color: string;
    className?: string;
}) => (
    <span
        aria-hidden
        className={cn("inline-block size-4 shrink-0 rounded-full", className)}
        style={{ backgroundColor: color }}
    />
);

const ProfileForm = ({
    initial,
    takenColors,
    onSave,
    onCancel,
}: {
    initial?: PlayerProfile;
    takenColors: string[];
    onSave: (profile: PlayerProfile) => void;
    onCancel?: () => void;
}) => {
    const r = useT().mobile.room;
    const [name, setName] = useState(initial?.name ?? "");
    const [color, setColor] = useState(
        () => initial?.color ?? pickColor(takenColors),
    );
    const clean = cleanName(name);

    return (
        <form
            className={card}
            onSubmit={(event) => {
                event.preventDefault();
                if (clean) onSave({ name: clean, color });
            }}
        >
            <h3 className="text-lg">{r.profileTitle}</h3>
            <label className="flex flex-col gap-1 text-sm font-semibold">
                {r.nameLabel}
                <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={NAME_MAX_LENGTH + 8}
                    placeholder={r.namePlaceholder}
                    autoComplete="nickname"
                    className="h-11 w-full rounded-md border border-input bg-background px-3 text-base font-normal placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
            </label>
            <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 text-sm font-semibold">
                    {r.colorLabel}
                </legend>
                <div className="grid grid-cols-8 gap-2">
                    {PLAYER_COLORS.map((c) => (
                        <button
                            key={c}
                            type="button"
                            aria-label={c}
                            aria-pressed={c === color}
                            onClick={() => setColor(c)}
                            className={cn(
                                "aspect-square w-full rounded-full border-2 border-transparent",
                                c === color &&
                                    "border-foreground ring-2 ring-background ring-inset",
                            )}
                            style={{ backgroundColor: c }}
                        />
                    ))}
                </div>
            </fieldset>
            <div className="flex gap-2">
                <Button
                    type="submit"
                    disabled={!clean}
                    className="h-11 flex-1 text-base font-bold"
                >
                    {r.save}
                </Button>
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline"
                        className="h-11"
                        onClick={onCancel}
                    >
                        {r.cancel}
                    </Button>
                )}
            </div>
        </form>
    );
};

const TeamPicker = ({
    member,
    disabled,
}: {
    member: Member;
    disabled: boolean;
}) => {
    const r = useT().mobile.room;
    return (
        <div className="flex gap-1" role="group" aria-label={r.teamLabel}>
            {TEAMS.map((team) => (
                <button
                    key={team}
                    type="button"
                    aria-pressed={member.team === team}
                    disabled={disabled}
                    onClick={() =>
                        void setTeam(
                            member.uid,
                            member.team === team ? null : team,
                        )
                    }
                    className={cn(
                        "h-9 rounded-md border px-2 text-sm font-semibold disabled:opacity-60",
                        member.team === team
                            ? "border-primary bg-primary text-primary-foreground"
                            : "bg-background",
                    )}
                >
                    {r.teams[team]}
                </button>
            ))}
        </div>
    );
};

const PlayerRow = ({
    member,
    room,
    uid,
}: {
    member: Member;
    room: RoomData;
    uid: string;
}) => {
    const r = useT().mobile.room;
    const isHost = room.host === uid;
    return (
        <li className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2">
            <ColorDot color={member.color} />
            <span className="min-w-0 flex-1 truncate font-semibold">
                {member.name}
                {member.uid === uid && (
                    <span className="font-normal text-muted-foreground">
                        {" "}
                        ({r.you})
                    </span>
                )}
            </span>
            {member.uid === room.host && (
                <span
                    className="flex items-center gap-1 text-xs font-bold text-muted-foreground"
                    title={r.host}
                >
                    <Crown className="size-4" />
                    {r.host}
                </span>
            )}
            <span
                className={cn(
                    "text-xs",
                    member.online ? "text-foreground" : "text-muted-foreground",
                )}
            >
                <span
                    aria-hidden
                    className={cn(
                        "mr-1 inline-block size-2 rounded-full",
                        member.online ? "bg-green-600" : "bg-muted-foreground",
                    )}
                />
                {member.online ? r.online : r.offline}
            </span>
            <div className="basis-full pl-6">
                {isHost ? (
                    <TeamPicker
                        member={member}
                        disabled={room.status === "playing"}
                    />
                ) : (
                    <span className="text-sm text-muted-foreground">
                        {member.team ? r.teams[member.team] : r.noTeam}
                    </span>
                )}
            </div>
        </li>
    );
};

/** Lobby: Start (host). Running: your role and End game (host). */
const GameSection = ({ room, uid }: { room: RoomData; uid: string }) => {
    const r = useT().mobile.room;
    const g = r.game;
    const [confirmEnd, setConfirmEnd] = useState(false);
    const isHost = room.host === uid;

    if (room.status === "lobby") {
        const ready = canStart(room);
        return (
            <section className={card}>
                <h3 className="text-lg">{g.title}</h3>
                <p className="text-[15px] text-muted-foreground">
                    {isHost ? g.lobbyHost : g.lobbyGuest}
                </p>
                {isHost && (
                    <>
                        <Button
                            className="h-12 text-base font-bold"
                            disabled={!ready}
                            onClick={() => void startGame()}
                        >
                            <Play className="size-5" />
                            {g.start}
                        </Button>
                        {!ready && (
                            <p className="text-sm text-muted-foreground">
                                {g.startNeeds}
                            </p>
                        )}
                    </>
                )}
            </section>
        );
    }

    const since = room.startedAt
        ? new Date(room.startedAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
          })
        : "–";
    return (
        <section className={cn(card, "border-primary")}>
            <h3 className="text-lg">{g.title}</h3>
            <p className="text-[15px] font-semibold">{g.running(since)}</p>
            <p className="text-[15px] text-muted-foreground">
                {g.role[teamOf(room, uid) ?? "none"]}
            </p>
            {isHost && (
                <Button
                    variant="outline"
                    className={cn(
                        "h-11",
                        confirmEnd &&
                            "border-destructive bg-destructive text-destructive-foreground",
                    )}
                    onClick={() => {
                        if (!confirmEnd) return setConfirmEnd(true);
                        setConfirmEnd(false);
                        void endGame();
                    }}
                    onBlur={() => setConfirmEnd(false)}
                >
                    <Flag className="size-4" />
                    {confirmEnd ? g.endConfirm : g.end}
                </Button>
            )}
        </section>
    );
};

const JoinedRoom = ({ room, uid }: { room: RoomData; uid: string }) => {
    const r = useT().mobile.room;
    const [confirmDelete, setConfirmDelete] = useState(false);
    const isHost = room.host === uid;
    const link = inviteUrl(
        room.id,
        window.location.origin,
        import.meta.env.BASE_URL,
    );
    const count = (team: Team) =>
        room.members.filter((m) => m.team === team).length;

    return (
        <>
            <GameSection room={room} uid={uid} />

            <section className={card}>
                <h3 className="text-lg">{r.inviteTitle}</h3>
                <p className="text-[15px] text-muted-foreground">
                    {r.inviteText}
                </p>
                <QrCode text={link} label={r.qrLabel} />
                <Button
                    className="h-12 text-base font-bold"
                    onClick={async () => {
                        const result = await shareOrFallback(link);
                        if (result === "clipboard") toast.success(r.linkCopied);
                        if (result === false) toast.error(r.linkFailed(link));
                    }}
                >
                    <Share2 className="size-5" />
                    {r.shareLink}
                </Button>
            </section>

            <section className={card}>
                <h3 className="flex items-center gap-2 text-lg">
                    <Users className="size-5" />
                    {r.playersTitle(room.members.length)}
                </h3>
                <p className="text-sm text-muted-foreground">
                    {r.teamsSummary(count("hiders"), count("seekers"))}{" "}
                    {room.status === "playing"
                        ? r.game.locked
                        : isHost
                          ? r.teamsHintHost
                          : r.teamsHint}
                </p>
                <ul className="divide-y">
                    {room.members.map((member) => (
                        <PlayerRow
                            key={member.uid}
                            member={member}
                            room={room}
                            uid={uid}
                        />
                    ))}
                </ul>
            </section>

            {isHost ? (
                <Button
                    variant="outline"
                    className={cn(
                        "h-11",
                        confirmDelete &&
                            "border-destructive bg-destructive text-destructive-foreground",
                    )}
                    onClick={() =>
                        confirmDelete
                            ? void deleteRoom()
                            : setConfirmDelete(true)
                    }
                    onBlur={() => setConfirmDelete(false)}
                >
                    {confirmDelete ? r.deleteConfirm : r.delete}
                </Button>
            ) : (
                <Button
                    variant="outline"
                    className="h-11"
                    onClick={() => void leaveRoom()}
                >
                    {r.leave}
                </Button>
            )}
        </>
    );
};

/**
 * The game-room part of the Room tab: profile, create or join a room, then
 * the lobby with invite link / QR code, players and teams.
 */
export const RoomPanel = () => {
    const r = useT().mobile.room;
    const $profile = useStore(playerProfile);
    const $state = useStore(roomState);
    const $invite = useStore(pendingInvite);
    const [editing, setEditing] = useState(false);

    if (!firebaseConfigured) {
        return (
            <section className={card}>
                <h3 className="text-lg">{r.roomsTitle}</h3>
                <p className="text-[15px] text-muted-foreground">
                    {r.notConfigured} {r.notConfiguredHint}
                </p>
            </section>
        );
    }

    const room = $state.status === "joined" ? $state.room : null;
    const takenColors = (room?.members ?? [])
        .filter((m) => $state.status === "joined" && m.uid !== $state.uid)
        .map((m) => m.color);

    if (!$profile || editing) {
        return (
            <ProfileForm
                initial={$profile}
                takenColors={takenColors}
                onSave={(profile) => {
                    void updateProfile(profile);
                    setEditing(false);
                }}
                onCancel={$profile ? () => setEditing(false) : undefined}
            />
        );
    }

    return (
        <>
            <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3">
                <ColorDot color={$profile.color} className="size-5" />
                <span className="min-w-0 flex-1 truncate font-semibold">
                    {$profile.name}
                </span>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditing(true)}
                    aria-label={r.editProfile}
                >
                    <Pencil className="size-4" />
                    {r.edit}
                </Button>
            </div>

            {$state.status === "error" && (
                <section
                    role="alert"
                    className="flex flex-col gap-2 rounded-lg border border-destructive p-4"
                >
                    <p className="text-[15px]">
                        {$state.error === "failed"
                            ? r.errors.failed($state.detail ?? "")
                            : r.errors[$state.error]}
                    </p>
                    <Button
                        variant="outline"
                        className="h-10"
                        onClick={dismissRoomError}
                    >
                        {r.ok}
                    </Button>
                </section>
            )}

            {$state.status === "connecting" && (
                <p className="px-1 text-[15px] text-muted-foreground">
                    {r.connecting}
                </p>
            )}

            {room && $state.status === "joined" ? (
                <>
                    {$invite && $invite !== room.id && (
                        <p className="rounded-lg border p-3 text-sm">
                            {r.alreadyInRoom}
                        </p>
                    )}
                    <JoinedRoom room={room} uid={$state.uid} />
                </>
            ) : $state.status !== "connecting" && $invite ? (
                <section className={card}>
                    <h3 className="text-lg">{r.invitedTitle}</h3>
                    <p className="text-[15px] text-muted-foreground">
                        {r.invitedText}
                    </p>
                    <div className="flex gap-2">
                        <Button
                            className="h-12 flex-1 text-base font-bold"
                            onClick={joinInvite}
                        >
                            {r.join}
                        </Button>
                        <Button
                            variant="outline"
                            className="h-12"
                            onClick={dismissInvite}
                        >
                            {r.notNow}
                        </Button>
                    </div>
                </section>
            ) : (
                $state.status !== "connecting" && (
                    <section className={card}>
                        <h3 className="text-lg">{r.roomsTitle}</h3>
                        <p className="text-[15px] text-muted-foreground">
                            {r.createText}
                        </p>
                        <Button
                            className="h-12 text-base font-bold"
                            onClick={() => void createRoom()}
                        >
                            {r.create}
                        </Button>
                    </section>
                )
            )}
        </>
    );
};
