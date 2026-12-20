import { useStore } from "@nanostores/react";
import {
    Map as MapIcon,
    MessageCircleQuestion,
    Plus,
    Settings,
    Share2,
    TrainFront,
    Users,
} from "lucide-react";

import { MobileSheet } from "@/components/MobileSheet";
import { QuestionMenu } from "@/components/QuestionMenu";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";
import { isLoading } from "@/lib/context";
import { shareHidingZone } from "@/lib/game-file";
import {
    type MobileTab,
    mobileTab,
    optionsOpen,
    questionMenuOpen,
} from "@/lib/mobile";
import { cn } from "@/lib/utils";

const TABS: { id: MobileTab; icon: typeof MapIcon }[] = [
    { id: "map", icon: MapIcon },
    { id: "questions", icon: MessageCircleQuestion },
    { id: "stations", icon: TrainFront },
    { id: "room", icon: Users },
];

/**
 * Phone layout (below md): bottom tab bar, gear button for the options,
 * the Ask button and the Room tab. The Questions and Stations tabs open the
 * sidebars as bottom sheets (see sidebar-l / sidebar-r).
 */
export const MobileShell = () => {
    const t = useT();
    const $tab = useStore(mobileTab);
    const $isLoading = useStore(isLoading);

    return (
        <div className="md:hidden group-[.fullscreen]:hidden">
            <button
                type="button"
                onClick={() => optionsOpen.set(true)}
                aria-label={t.mobile.openOptions}
                data-tutorial-id="mobile-options"
                className="fixed right-3 top-4 z-1030 flex size-11 items-center justify-center rounded-lg border bg-card text-card-foreground shadow-md"
            >
                <Settings className="size-5" />
            </button>

            {$tab === "map" && (
                <button
                    type="button"
                    onClick={() => questionMenuOpen.set(true)}
                    disabled={$isLoading}
                    data-tutorial-id="mobile-ask"
                    className="fixed bottom-28 left-1/2 z-1030 flex h-14 -translate-x-1/2 items-center gap-2 rounded-full bg-primary pl-5 pr-6 font-display text-lg font-black uppercase tracking-wide text-primary-foreground shadow-lg disabled:opacity-60"
                >
                    <Plus className="size-6" strokeWidth={3} />
                    {t.mobile.ask}
                </button>
            )}

            <MobileSheet
                open={$tab === "room"}
                onClose={() => mobileTab.set("map")}
            >
                <div className="flex flex-col gap-4 px-2 pb-6">
                    <h2 className="rounded-md bg-primary px-3 py-2 font-display text-2xl font-black uppercase tracking-tight text-primary-foreground">
                        {t.mobile.room.title}
                    </h2>
                    <section className="flex flex-col gap-2 rounded-lg border bg-card p-4">
                        <h3 className="text-lg">{t.mobile.room.roomsTitle}</h3>
                        <p className="text-[15px] text-muted-foreground">
                            {t.mobile.room.roomsText}
                        </p>
                    </section>
                    <section className="flex flex-col gap-3 rounded-lg border bg-card p-4">
                        <h3 className="text-lg">{t.mobile.room.shareTitle}</h3>
                        <p className="text-[15px] text-muted-foreground">
                            {t.mobile.room.shareText}
                        </p>
                        <Button
                            onClick={shareHidingZone}
                            disabled={$isLoading}
                            className="h-12 text-base font-bold"
                            data-tutorial-id="mobile-share"
                        >
                            <Share2 className="size-5" />
                            {t.options.optionDrawers.share}
                        </Button>
                    </section>
                </div>
            </MobileSheet>

            <nav
                aria-label={t.mobile.tabs.label}
                className="fixed inset-x-0 bottom-0 z-1036 grid h-16 grid-cols-4 border-t bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground"
            >
                {TABS.map(({ id, icon: Icon }) => {
                    const active = $tab === id;
                    return (
                        <button
                            key={id}
                            type="button"
                            aria-current={active ? "page" : undefined}
                            onClick={() =>
                                mobileTab.set(
                                    active && id !== "map" ? "map" : id,
                                )
                            }
                            data-tutorial-id={`mobile-tab-${id}`}
                            className={cn(
                                "relative flex flex-col items-center justify-center gap-0.5 text-xs font-bold",
                                active
                                    ? "text-primary dark:text-link"
                                    : "text-muted-foreground",
                            )}
                        >
                            {active && (
                                <span className="absolute inset-x-5 top-0 h-1 rounded-b bg-primary" />
                            )}
                            <Icon
                                className="size-6"
                                strokeWidth={active ? 2.5 : 2}
                            />
                            {t.mobile.tabs[id]}
                        </button>
                    );
                })}
            </nav>

            <QuestionMenu />
        </div>
    );
};
