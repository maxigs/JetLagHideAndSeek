import { type RefObject, useCallback, useSyncExternalStore } from "react";
import { MdOutlineVerticalAlignTop } from "react-icons/md";

import { Button, type ButtonProps } from "@/components/ui/button";

export function ScrollToTop({
    minHeight, // Height from which button will be visible
    scrollTo, // Height to go on scroll to top
    element,
    ...props
}: ButtonProps & {
    minHeight?: number;
    scrollTo?: number;
    element?: RefObject<HTMLDivElement | null>;
}) {
    // The scroll position is outside state: subscribe to it instead of
    // copying it into React state in an effect
    const subscribe = useCallback(
        (onChange: () => void) => {
            const target = element ? element.current : document;
            if (!target) return () => {};
            target.addEventListener("scroll", onChange);
            return () => target.removeEventListener("scroll", onChange);
        },
        [element],
    );
    const visible = useSyncExternalStore(
        subscribe,
        () => {
            const top = element
                ? (element.current?.scrollTop ?? 0)
                : document.documentElement.scrollTop;
            return top >= (minHeight ?? 0);
        },
        () => false,
    );

    return (
        <>
            {visible && (
                <Button
                    onClick={() => {
                        if (element) {
                            if (!element.current) return;
                            element.current.scrollTo({
                                top: scrollTo ?? 0,
                                behavior: "smooth",
                            });
                        } else {
                            window.scrollTo({
                                top: scrollTo ?? 0,
                                behavior: "smooth",
                            });
                        }
                    }}
                    variant="ghost"
                    className="fixed rounded-full right-2 w-12 h-12 z-1050 hover:bg-slate-500 p-1"
                    {...props}
                >
                    <MdOutlineVerticalAlignTop className="w-1/2! h-1/2! " />
                </Button>
            )}
        </>
    );
}
