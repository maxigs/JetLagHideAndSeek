import { useStore } from "@nanostores/react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    type ReactNode,
    useEffect,
    useEffectEvent,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    AlertDialog,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { SidebarGroup, SidebarMenu } from "@/components/ui/sidebar-l";
import { useIsMobile } from "@/hooks/use-mobile";
import { tutorialStepId } from "@/hooks/use-tutorial-step";
import { type Messages, useT } from "@/i18n";
import { showTutorial, tutorialStep } from "@/lib/context";
import { cn } from "@/lib/utils";

import {
    MatchingQuestionComponent,
    MeasuringQuestionComponent,
    RadiusQuestionComponent,
    TentacleQuestionComponent,
    ThermometerQuestionComponent,
} from "./QuestionCards";

interface TutorialStep {
    /** Stable name; components react to it via useTutorialStep */
    id: string;
    title: string;
    content: ReactNode;
    targetSelector?: string; // CSS selector for the element to highlight
    position?: "top" | "bottom" | "center"; // Where to position the dialog relative to target
    isDescription?: boolean;
}

const buildTutorialSteps = ({
    tutorial: { steps },
}: Messages): TutorialStep[] => [
    {
        id: "welcome",
        title: steps.welcome.title,
        content: steps.welcome.content,
        position: "center",
    },
    {
        id: "overview",
        title: steps.overview.title,
        content: steps.overview.content,
        position: "center",
    },
    {
        id: "placePicker",
        title: steps.placePicker.title,
        content: steps.placePicker.content,
        targetSelector: '[data-tutorial-id="place-picker"]',
        position: "bottom",
    },
    {
        id: "locationManagement",
        title: steps.locationManagement.title,
        content: steps.locationManagement.content,
        targetSelector: '[data-tutorial-id="place-picker-content"]',
        position: "bottom",
    },
    {
        id: "polygonDrawing",
        title: steps.polygonDrawing.title,
        content: steps.polygonDrawing.content,
        targetSelector: ".leaflet-draw-draw-polygon",
        position: "top",
    },
    {
        id: "openSidebar",
        title: steps.openSidebar.title,
        content: steps.openSidebar.content,
        targetSelector: '[data-tutorial-id="left-sidebar-trigger"]',
        position: "bottom",
    },
    {
        id: "questionInterface1",
        title: steps.questionInterface1.title,
        content: steps.questionInterface1.content,
        targetSelector: '[data-tutorial-id="add-questions-buttons"]',
        position: "top",
    },
    {
        id: "questionInterface2",
        title: steps.questionInterface2.title,
        content: steps.questionInterface2.content,
        position: "center",
    },
    {
        id: "radius",
        title: steps.radius.title,
        content: (
            <>
                {steps.radius.intro}
                <br />
                <br />
                <SidebarGroup className="text-foreground">
                    <SidebarMenu>
                        <RadiusQuestionComponent
                            questionKey={Math.random()}
                            data={{
                                collapsed: false,
                                drag: true,
                                hidden: false,
                                lat: 35.6762,
                                lng: 139.6503,
                                radius: 10,
                                unit: "miles",
                                color: "blue",
                                within: false,
                            }}
                        />
                    </SidebarMenu>
                </SidebarGroup>
                <br />
                {steps.radius.content}
            </>
        ),
        isDescription: false,
        position: "center",
    },
    {
        id: "thermometer",
        title: steps.thermometer.title,
        content: (
            <>
                {steps.thermometer.intro}
                <br />
                <br />
                <SidebarGroup className="text-foreground">
                    <SidebarMenu>
                        <ThermometerQuestionComponent
                            questionKey={Math.random()}
                            data={{
                                collapsed: false,
                                drag: true,
                                hidden: false,
                                latA: 35.6762,
                                lngA: 139.6503,
                                latB: 35.6762,
                                lngB: 139.7503,
                                colorA: "red",
                                colorB: "blue",
                                warmer: false,
                            }}
                        />
                    </SidebarMenu>
                </SidebarGroup>
                <br />
                {steps.thermometer.content}
            </>
        ),
        position: "center",
    },
    {
        id: "tentacles",
        title: steps.tentacles.title,
        content: (
            <>
                {steps.tentacles.intro}
                <br />
                <br />
                <SidebarGroup className="text-foreground">
                    <SidebarMenu>
                        <TentacleQuestionComponent
                            questionKey={Math.random()}
                            data={{
                                collapsed: false,
                                drag: true,
                                hidden: false,
                                lat: 35.6762,
                                lng: 139.6503,
                                radius: 15,
                                unit: "miles",
                                color: "red",
                                locationType: "theme_park",
                                location: false,
                            }}
                        />
                    </SidebarMenu>
                </SidebarGroup>
                <br />
                {steps.tentacles.content}
            </>
        ),
        position: "center",
    },
    {
        id: "matching1",
        title: steps.matching1.title,
        content: (
            <>
                {steps.matching1.intro}
                <br />
                <br />
                <SidebarGroup className="text-foreground">
                    <SidebarMenu>
                        <MatchingQuestionComponent
                            questionKey={Math.random()}
                            data={{
                                collapsed: false,
                                drag: true,
                                hidden: false,
                                lat: 35.6762,
                                lng: 139.6503,
                                color: "blue",
                                same: true,
                                type: "airport",
                            }}
                        />
                    </SidebarMenu>
                </SidebarGroup>
                <br />
                {steps.matching1.content}
            </>
        ),
        position: "center",
    },
    {
        id: "matching2",
        title: steps.matching2.title,
        content: steps.matching2.content,
        position: "center",
    },
    {
        id: "measuring1",
        title: steps.measuring1.title,
        content: (
            <>
                {steps.measuring1.intro}
                <br />
                <br />
                <SidebarGroup className="text-foreground">
                    <SidebarMenu>
                        <MeasuringQuestionComponent
                            questionKey={Math.random()}
                            data={{
                                collapsed: false,
                                drag: true,
                                hidden: false,
                                lat: 35.6762,
                                lng: 139.6503,
                                color: "green",
                                hiderCloser: true,
                                type: "coastline",
                            }}
                        />
                    </SidebarMenu>
                </SidebarGroup>
                <br />
                {steps.measuring1.content}
            </>
        ),
        position: "center",
    },
    {
        id: "measuring2",
        title: steps.measuring2.title,
        content: steps.measuring2.content,
        position: "center",
    },
    {
        id: "sharing",
        title: steps.sharing.title,
        content: steps.sharing.content,
        targetSelector: '[data-tutorial-id="share-questions-button"]',
        position: "top",
    },
    {
        id: "hiderMode",
        title: steps.hiderMode.title,
        content: steps.hiderMode.content,
        position: "center",
    },
    {
        id: "options",
        title: steps.options.title,
        content: steps.options.content,
        targetSelector: '[data-tutorial-id="option-questions-button"]',
        position: "top",
    },
    {
        id: "dataSources",
        title: steps.dataSources.title,
        content: steps.dataSources.content,
        position: "center",
    },
    {
        id: "ready",
        title: steps.ready.title,
        content: steps.ready.content,
        position: "center",
    },
];

/** Shorter tour for the phone layout (below md). */
const buildMobileTutorialSteps = ({
    tutorial: { mobileSteps: steps },
}: Messages): TutorialStep[] => [
    { id: "welcome", ...steps.welcome, position: "center" },
    {
        id: "placePicker",
        ...steps.placePicker,
        targetSelector: '[data-tutorial-id="place-picker"]',
        position: "bottom",
    },
    {
        // Same id as on desktop: opens the place picker
        id: "locationManagement",
        ...steps.locationManagement,
        targetSelector: '[data-tutorial-id="place-picker-content"]',
        position: "bottom",
    },
    {
        id: "ask",
        ...steps.ask,
        targetSelector: '[data-tutorial-id="mobile-ask"]',
        position: "top",
    },
    {
        id: "questionsTab",
        ...steps.questionsTab,
        targetSelector: '[data-tutorial-id="mobile-tab-questions"]',
        position: "top",
    },
    { id: "readMap", ...steps.readMap, position: "center" },
    {
        id: "stationsTab",
        ...steps.stationsTab,
        targetSelector: '[data-tutorial-id="mobile-tab-stations"]',
        position: "top",
    },
    {
        id: "roomTab",
        ...steps.roomTab,
        targetSelector: '[data-tutorial-id="mobile-tab-room"]',
        position: "top",
    },
    { id: "hiderMode", ...steps.hiderMode, position: "center" },
    {
        id: "options",
        ...steps.options,
        targetSelector: '[data-tutorial-id="mobile-options"]',
        position: "bottom",
    },
    { id: "ready", ...steps.ready, position: "center" },
];

const TutorialOverlay = ({
    targetSelector,
    isVisible,
}: {
    targetSelector?: string;
    isVisible: boolean;
}) => {
    const [highlightedElement, setHighlightedElement] =
        useState<Element | null>(null);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (!isVisible || !targetSelector) {
                setHighlightedElement(null);
                return;
            }

            setHighlightedElement(
                document.querySelector(targetSelector) || null,
            );
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [targetSelector, isVisible]);

    if (!isVisible) {
        return null;
    }

    const rect = highlightedElement?.getBoundingClientRect();
    const padding = 12;

    return (
        <div className="fixed inset-0 z-9999 pointer-events-none">
            {highlightedElement && rect ? (
                <div>
                    <div
                        className="absolute transition-all duration-500 ease-out tutorial-highlight-pulse"
                        style={{
                            left: rect.left - padding,
                            top: rect.top - padding,
                            width: rect.width + padding * 2,
                            height: rect.height + padding * 2,
                            boxShadow: `
                                    0 0 0 4px rgba(59, 130, 246, 0.8),
                                    0 0 0 8px rgba(59, 130, 246, 0.4),
                                    0 0 0 9999px rgba(0, 0, 0, 0.6),
                                    0 0 30px rgba(59, 130, 246, 0.6)
                                `,
                            borderRadius: "12px",
                            border: "3px solid rgb(59, 130, 246)",
                            background: "transparent",
                            zIndex: 10000,
                        }}
                    >
                        <div
                            className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-400/20 to-purple-400/20"
                            style={{
                                animation: "breathe 3s infinite ease-in-out",
                            }}
                        />
                    </div>
                </div>
            ) : (
                <div className="absolute inset-0 bg-black/60 transition-opacity duration-300" />
            )}
        </div>
    );
};

export const TutorialDialog = () => {
    const $showTutorial = useStore(showTutorial);
    const dialogRef = useRef<HTMLDivElement>(null);
    const $tutorialStep = useStore(tutorialStep);
    const t = useT();
    const isMobile = useIsMobile();
    const tutorialSteps = useMemo(
        () => (isMobile ? buildMobileTutorialSteps(t) : buildTutorialSteps(t)),
        [t, isMobile],
    );

    const handleNext = () => {
        if ($tutorialStep < tutorialSteps.length - 1) {
            tutorialStep.set($tutorialStep + 1);
        }
    };

    const handlePrevious = () => {
        if ($tutorialStep > 0) {
            tutorialStep.set($tutorialStep - 1);
        }
    };
    const handleClose = () => {
        showTutorial.set(false);
    };

    const currentTutorialStep =
        tutorialSteps[Math.min($tutorialStep, tutorialSteps.length - 1)];

    // Tell components which step is on screen (see useTutorialStep)
    useEffect(() => {
        tutorialStepId.set($showTutorial ? currentTutorialStep.id : null);
    }, [$showTutorial, currentTutorialStep.id]);

    // The phone tour is shorter: don't leave the step past its end
    useEffect(() => {
        if ($tutorialStep > tutorialSteps.length - 1) {
            tutorialStep.set(tutorialSteps.length - 1);
        }
    }, [$tutorialStep, tutorialSteps.length]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (!$showTutorial || !dialogRef.current) return;

            const dialogElement = dialogRef.current;
            const isMobile = window.innerWidth < 768; // Tailwind md breakpoint
            const maxWidth = isMobile ? window.innerWidth - 40 : 680;

            dialogElement.style.maxWidth = `${maxWidth}px`;
            dialogElement.style.width = "auto";
            dialogElement.style.height = "auto";

            if (!currentTutorialStep.targetSelector) {
                dialogElement.style.position = "fixed";
                dialogElement.style.left = "50%";
                dialogElement.style.top = "50%";
                dialogElement.style.transform = "translate(-50%, -50%)";
                dialogElement.style.right = "auto";
                dialogElement.style.bottom = "auto";
                return;
            }

            const targetElement = document.querySelector(
                currentTutorialStep.targetSelector,
            ) as HTMLElement;

            if (!targetElement) {
                // If target element not found, center the dialog
                dialogElement.style.position = "fixed";
                dialogElement.style.left = "50%";
                dialogElement.style.top = "50%";
                dialogElement.style.transform = "translate(-50%, -50%)";
                dialogElement.style.right = "auto";
                dialogElement.style.bottom = "auto";
                return;
            }

            const rect = targetElement.getBoundingClientRect();
            const position = currentTutorialStep.position || "center";
            const padding = 20;

            // Ensure positioning is set but don't reset transform immediately
            dialogElement.style.position = "fixed";

            const dialogRect = dialogElement.getBoundingClientRect();
            const dialogWidth = Math.min(
                dialogRect.width || 680,
                isMobile ? window.innerWidth - padding * 2 : 680,
            );
            const dialogHeight = dialogRect.height || 400;

            let finalX: number;
            let finalY: number;

            // On mobile, use simpler positioning logic
            if (isMobile) {
                // On mobile, always center horizontally and position vertically based on target
                finalX = (window.innerWidth - dialogWidth) / 2;

                switch (position) {
                    case "top": {
                        finalY = Math.max(
                            padding,
                            rect.top - dialogHeight - padding,
                        );
                        // If no space above, move to below
                        if (finalY < padding) {
                            finalY = Math.min(
                                rect.bottom + padding,
                                window.innerHeight - dialogHeight - padding,
                            );
                        }
                        break;
                    }
                    case "bottom": {
                        finalY = Math.min(
                            rect.bottom + padding,
                            window.innerHeight - dialogHeight - padding,
                        );
                        // If no space below, move to above
                        if (
                            finalY + dialogHeight >
                            window.innerHeight - padding
                        ) {
                            finalY = Math.max(
                                padding,
                                rect.top - dialogHeight - padding,
                            );
                        }
                        break;
                    }
                    default:
                        // Center
                        finalY = (window.innerHeight - dialogHeight) / 2;
                        break;
                }

                // Ensure dialog stays within viewport bounds
                finalY = Math.max(
                    padding,
                    Math.min(
                        finalY,
                        window.innerHeight - dialogHeight - padding,
                    ),
                );
            } else {
                // Desktop positioning logic (unchanged)
                switch (position) {
                    case "top": {
                        finalX = Math.max(
                            padding,
                            Math.min(
                                window.innerWidth - dialogWidth - padding,
                                rect.left + rect.width / 2 - dialogWidth / 2,
                            ),
                        );
                        finalY = Math.max(
                            padding,
                            rect.top - dialogHeight - padding,
                        );
                        // If no space above, flip to below
                        if (finalY < padding) {
                            finalY = rect.bottom + padding;
                        }
                        break;
                    }
                    case "bottom": {
                        finalX = Math.max(
                            padding,
                            Math.min(
                                window.innerWidth - dialogWidth - padding,
                                rect.left + rect.width / 2 - dialogWidth / 2,
                            ),
                        );
                        finalY = rect.bottom + padding;
                        // If no space below, flip to above
                        if (
                            finalY + dialogHeight >
                            window.innerHeight - padding
                        ) {
                            finalY = Math.max(
                                padding,
                                rect.top - dialogHeight - padding,
                            );
                        }
                        break;
                    }
                    default:
                        // Center
                        dialogElement.style.left = "50%";
                        dialogElement.style.top = "50%";
                        dialogElement.style.transform = "translate(-50%, -50%)";
                        dialogElement.style.right = "auto";
                        dialogElement.style.bottom = "auto";
                        return;
                }
            }

            // Apply positioning smoothly
            dialogElement.style.transform = "none";
            dialogElement.style.left = `${finalX}px`;
            dialogElement.style.top = `${finalY}px`;
            dialogElement.style.right = "auto";
            dialogElement.style.bottom = "auto";
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [
        $tutorialStep,
        $showTutorial,
        currentTutorialStep.position,
        currentTutorialStep.targetSelector,
    ]);

    // Reads the current step and handlers without re-subscribing on each render
    const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
        switch (event.key) {
            case "ArrowRight":
            case "ArrowDown":
                event.preventDefault();
                handleNext();
                break;
            case "ArrowLeft":
            case "ArrowUp":
                event.preventDefault();
                handlePrevious();
                break;
            case "Escape":
                event.preventDefault();
                handleClose();
                break;
            case "Enter":
            case " ":
                event.preventDefault();
                if ($tutorialStep === tutorialSteps.length - 1) {
                    handleClose();
                } else {
                    handleNext();
                }
                break;
        }
    });

    useEffect(() => {
        if (!$showTutorial) return;

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [$showTutorial]);

    return (
        <>
            <TutorialOverlay
                targetSelector={currentTutorialStep.targetSelector}
                isVisible={$showTutorial}
            />
            <AlertDialog open={$showTutorial} onOpenChange={showTutorial.set}>
                <AlertDialogPrimitive.AlertDialogContent
                    ref={dialogRef}
                    className={cn(
                        "fixed z-10000 grid w-full gap-4 border bg-background p-4 md:p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg",
                        "max-h-[50vh]! overflow-y-auto tutorial-dialog",
                        // Only apply default center positioning for non-targeted steps.
                        // The centring transform is set inline by the effect
                        // above (no translate-* classes: in Tailwind 4 they
                        // would add to it instead of being replaced).
                        !currentTutorialStep.targetSelector &&
                            "left-[50%] top-[50%] max-h-[90vh]!",
                    )}
                    style={{
                        maxWidth: "min(680px, calc(100vw - 40px))",
                        width: "auto",
                        transition:
                            "left 0.3s ease-out, top 0.3s ease-out, transform 0.3s ease-out",
                    }}
                    data-tutorial-active={$showTutorial}
                >
                    <AlertDialogHeader className="space-y-4">
                        <div className="flex items-center justify-between">
                            <AlertDialogTitle className="text-2xl font-bold text-left">
                                {currentTutorialStep.title}
                            </AlertDialogTitle>
                        </div>

                        <div className="flex space-x-2">
                            {tutorialSteps.map((step, index) => (
                                <div
                                    key={step.id}
                                    className={`h-2 rounded-full flex-1 ${
                                        index <= $tutorialStep
                                            ? "bg-primary"
                                            : "bg-muted-foreground/40"
                                    }`}
                                />
                            ))}
                        </div>
                    </AlertDialogHeader>

                    {(currentTutorialStep.isDescription ?? true) ? (
                        <AlertDialogDescription className="text-base leading-relaxed whitespace-pre-line">
                            {currentTutorialStep.content}
                        </AlertDialogDescription>
                    ) : (
                        <div className="text-base leading-relaxed whitespace-pre-line text-muted-foreground">
                            {currentTutorialStep.content}
                        </div>
                    )}

                    <div className="flex flex-col gap-y-2 justify-between items-center pt-4">
                        <div className="flex items-center space-x-2">
                            <Button
                                variant="outline"
                                onClick={handleClose}
                                className="text-sm"
                            >
                                {t.tutorial.skipTutorial}
                            </Button>
                            <div className="hidden md:block text-xs text-muted-foreground">
                                {t.tutorial.keyboardHint}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {t.tutorial.stepCounter(
                                    $tutorialStep + 1,
                                    tutorialSteps.length,
                                )}
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Button
                                variant="outline"
                                onClick={handlePrevious}
                                disabled={$tutorialStep === 0}
                                className="flex items-center space-x-1"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                <span>{t.tutorial.previous}</span>
                            </Button>
                            {$tutorialStep === tutorialSteps.length - 1 ? (
                                <Button
                                    onClick={handleClose}
                                    variant="secondary"
                                >
                                    <span>{t.tutorial.getStarted}</span>
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleNext}
                                    className="flex items-center space-x-1"
                                >
                                    <span>{t.tutorial.next}</span>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                </AlertDialogPrimitive.AlertDialogContent>
            </AlertDialog>
        </>
    );
};
