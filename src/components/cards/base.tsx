import { useStore } from "@nanostores/react";
import { EyeIcon, EyeOffIcon, LockIcon, LockOpenIcon } from "lucide-react";
import { useRef, useState } from "react";
import { VscChevronDown, VscShare, VscTrash } from "react-icons/vsc";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
} from "@/components/ui/sidebar-l";
import { useT } from "@/i18n";
import { isLoading, questions } from "@/lib/context";
import { cn } from "@/lib/utils";

import { RoomCardBar, useRoomCardState } from "./room";

/** Category colours from the home game's question menu (see tailwind.config.mjs). */
const CATEGORY_BADGE: Record<string, string> = {
    radius: "bg-question-radar text-question-radar-foreground",
    thermometer: "bg-question-thermometer text-question-thermometer-foreground",
    matching: "bg-question-matching text-question-matching-foreground",
    measuring: "bg-question-measuring text-question-measuring-foreground",
    tentacles: "bg-question-tentacles text-question-tentacles-foreground",
};

const CATEGORY_BORDER: Record<string, string> = {
    radius: "border-question-radar",
    thermometer: "border-question-thermometer",
    matching: "border-question-matching",
    measuring: "border-question-measuring",
    tentacles: "border-question-tentacles",
};

export const QuestionCard = ({
    children,
    questionKey,
    className,
    label,
    sub,
    collapsed,
    locked,
    hidden,
    setLocked,
    setHidden,
    setCollapsed,
}: {
    children: React.ReactNode;
    questionKey: number;
    className?: string;
    label?: string;
    sub?: string;
    collapsed?: boolean;
    locked?: boolean;
    hidden?: boolean;
    setLocked?: (locked: boolean) => void;
    setHidden?: (hidden: boolean) => void;
    setCollapsed?: (collapsed: boolean) => void;
}) => {
    const [isCollapsed, setIsCollapsed] = useState(collapsed ?? false);
    const $questions = useStore(questions);
    const $isLoading = useStore(isLoading);
    const t = useT();
    const category = $questions.find((q) => q.key === questionKey)?.id ?? "";
    const copyButtonRef = useRef<HTMLButtonElement>(null);
    // In a game room, asked questions belong to the room: no lock or delete
    const roomState = useRoomCardState(questionKey);
    const inRoom = roomState !== "none";
    const asked = inRoom && roomState !== "draft";

    const toggleCollapse = () => {
        if (setCollapsed) {
            setCollapsed(!isCollapsed);
        }
        setIsCollapsed((prevState) => !prevState);
    };

    return (
        <>
            <SidebarGroup
                className={cn(
                    "border-t-4",
                    CATEGORY_BORDER[category],
                    className,
                )}
            >
                <div className="relative">
                    <button
                        onClick={toggleCollapse}
                        className={cn(
                            "absolute top-2 left-2 text-sidebar-foreground border rounded-md transition-all duration-500",
                            isCollapsed && "-rotate-90",
                        )}
                    >
                        <VscChevronDown />
                    </button>
                    <SidebarGroupLabel
                        className="ml-8 mr-8 cursor-pointer"
                        onClick={toggleCollapse}
                    >
                        <span
                            className={cn(
                                "rounded px-2 py-0.5 font-display text-sm font-bold uppercase tracking-wide",
                                CATEGORY_BADGE[category],
                            )}
                        >
                            {label}
                        </span>
                        {sub && (
                            <span className="ml-2 text-sidebar-foreground/70">
                                {sub}
                            </span>
                        )}
                    </SidebarGroupLabel>
                    <SidebarGroupContent
                        className={cn(
                            "overflow-hidden transition-all duration-1000 max-h-[100rem]", // 100rem is arbitrary
                            isCollapsed && "max-h-0",
                        )}
                    >
                        <SidebarMenu>{children}</SidebarMenu>
                        <RoomCardBar questionKey={questionKey} />
                        <div className="flex gap-2 pt-2 px-2 justify-center">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm">
                                        <VscShare />
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle className="text-2xl">
                                            {t.questions.card.shareTitle}
                                        </DialogTitle>
                                        <DialogDescription>
                                            {t.questions.card.shareDescription}
                                        </DialogDescription>
                                    </DialogHeader>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="mb-2 sm:mb-0 transition-colors"
                                        ref={copyButtonRef}
                                        onClick={() => {
                                            navigator.clipboard
                                                .writeText(
                                                    JSON.stringify(
                                                        $questions.find(
                                                            (q) =>
                                                                q.key ===
                                                                questionKey,
                                                        ),
                                                        null,
                                                        4,
                                                    ),
                                                )
                                                .then(() => {
                                                    if (copyButtonRef.current) {
                                                        copyButtonRef.current.textContent =
                                                            t.questions.card.copied;
                                                        copyButtonRef.current.classList.add(
                                                            "bg-green-500",
                                                        );
                                                        setTimeout(() => {
                                                            if (
                                                                copyButtonRef.current
                                                            ) {
                                                                copyButtonRef.current.textContent =
                                                                    t.questions.card.copyToClipboard;
                                                                copyButtonRef.current.classList.remove(
                                                                    "bg-green-500",
                                                                );
                                                            }
                                                        }, 2000);
                                                    }
                                                })
                                                .catch(() => {
                                                    if (copyButtonRef.current) {
                                                        copyButtonRef.current.textContent =
                                                            t.questions.card.copyFailed;
                                                        copyButtonRef.current.classList.add(
                                                            "bg-red-500",
                                                        );
                                                        setTimeout(() => {
                                                            if (
                                                                copyButtonRef.current
                                                            ) {
                                                                copyButtonRef.current.textContent =
                                                                    t.questions.card.copyToClipboard;
                                                                copyButtonRef.current.classList.remove(
                                                                    "bg-red-500",
                                                                );
                                                            }
                                                        }, 2000);
                                                    }
                                                });
                                        }}
                                    >
                                        {t.questions.card.copyToClipboard}
                                    </Button>
                                    <textarea
                                        className="w-full h-[300px] bg-muted text-foreground rounded-md p-2"
                                        readOnly
                                        value={JSON.stringify(
                                            $questions.find(
                                                (q) => q.key === questionKey,
                                            ),
                                            null,
                                            4,
                                        )}
                                    ></textarea>
                                </DialogContent>
                            </Dialog>
                            {!asked && (
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={$isLoading}
                                        >
                                            <VscTrash />
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>
                                                {t.questions.card.deleteTitle}
                                            </AlertDialogTitle>
                                            <AlertDialogDescription>
                                                {
                                                    t.questions.card
                                                        .deleteDescription
                                                }
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>
                                                {t.common.cancel}
                                            </AlertDialogCancel>
                                            {!inRoom && (
                                                <AlertDialogAction
                                                    onClick={() => {
                                                        questions.set([]);
                                                    }}
                                                >
                                                    {t.questions.card.deleteAll}
                                                </AlertDialogAction>
                                            )}
                                            <AlertDialogAction
                                                onClick={() => {
                                                    questions.set(
                                                        $questions.filter(
                                                            (q) =>
                                                                q.key !==
                                                                questionKey,
                                                        ),
                                                    );
                                                }}
                                                className="mb-2 sm:mb-0"
                                            >
                                                {
                                                    t.questions.card
                                                        .deleteQuestion
                                                }
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                            {locked !== undefined && !asked && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setLocked!(!locked)}
                                    disabled={$isLoading}
                                >
                                    {locked ? <LockIcon /> : <LockOpenIcon />}
                                </Button>
                            )}
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setHidden!(!hidden)}
                                disabled={$isLoading}
                            >
                                {hidden ? <EyeOffIcon /> : <EyeIcon />}
                            </Button>
                        </div>
                    </SidebarGroupContent>
                </div>
            </SidebarGroup>
            <Separator className="h-1" />
        </>
    );
};
