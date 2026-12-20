import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";

import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Bottom sheet for the phone layout. It sits above the tab bar and does not
 * block the map above it, so pins can still be dragged while it is open.
 */
export const MobileSheet = ({
    open,
    onClose,
    children,
    className,
}: {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
}) => {
    const t = useT();
    const [expanded, setExpanded] = useState(false);

    return (
        <section
            aria-hidden={!open}
            inert={!open}
            data-mobile-sheet
            className={cn(
                "fixed inset-x-0 bottom-16 z-1035 flex flex-col rounded-t-2xl border-t border-sidebar-border bg-sidebar text-sidebar-foreground shadow-[0_-8px_24px_rgba(0,0,0,0.18)] transition-[translate,height] duration-300 ease-out md:hidden",
                expanded ? "h-[calc(100svh-8rem)]" : "h-[52svh]",
                open
                    ? "translate-y-0"
                    : "pointer-events-none translate-y-[calc(100%+4rem)]",
                className,
            )}
        >
            <div className="flex h-11 shrink-0 items-center justify-between px-2">
                <button
                    type="button"
                    onClick={() => setExpanded((e) => !e)}
                    aria-label={
                        expanded
                            ? t.mobile.sheet.collapse
                            : t.mobile.sheet.expand
                    }
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md"
                >
                    <span className="h-1.5 w-10 rounded-full bg-muted-foreground/40" />
                    {expanded ? (
                        <ChevronDown className="size-5 text-muted-foreground" />
                    ) : (
                        <ChevronUp className="size-5 text-muted-foreground" />
                    )}
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={t.mobile.sheet.close}
                    className="flex size-11 items-center justify-center rounded-md hover:bg-sidebar-accent"
                >
                    <X className="size-5" />
                </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                {children}
            </div>
        </section>
    );
};
