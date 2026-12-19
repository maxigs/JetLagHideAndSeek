import { useStore } from "@nanostores/react";
import * as turf from "@turf/turf";
import React from "react";
import { toast } from "react-toastify";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { SidebarMenuButton } from "@/components/ui/sidebar-l";
import { useT } from "@/i18n";
import {
    addQuestion,
    defaultCustomQuestions,
    isLoading,
    leafletMapContext,
} from "@/lib/context";

export const AddQuestionDialog = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const $isLoading = useStore(isLoading);
    const t = useT();
    const [open, setOpen] = React.useState(false);

    const runAddRadius = () => {
        const map = leafletMapContext.get();
        if (!map) return false;
        const center = map.getCenter();
        addQuestion({
            id: "radius",
            data: { lat: center.lat, lng: center.lng },
        });
        return true;
    };

    const runAddThermometer = () => {
        const map = leafletMapContext.get();
        if (!map) return false;
        const center = map.getCenter();
        const destination = turf.destination([center.lng, center.lat], 5, 90, {
            units: "miles",
        });

        addQuestion({
            id: "thermometer",
            data: {
                latA: center.lat,
                lngB: center.lng,
                latB: destination.geometry.coordinates[1],
                lngA: destination.geometry.coordinates[0],
            },
        });

        return true;
    };

    const runAddTentacles = () => {
        const map = leafletMapContext.get();
        if (!map) return false;
        const center = map.getCenter();
        addQuestion({
            id: "tentacles",
            data: defaultCustomQuestions.get()
                ? {
                      lat: center.lat,
                      lng: center.lng,
                      locationType: "custom",
                      places: [],
                  }
                : { lat: center.lat, lng: center.lng },
        });
        return true;
    };

    const runAddMatching = () => {
        const map = leafletMapContext.get();
        if (!map) return false;
        const center = map.getCenter();
        addQuestion({
            id: "matching",
            data: defaultCustomQuestions.get()
                ? { lat: center.lat, lng: center.lng, type: "custom-points" }
                : { lat: center.lat, lng: center.lng },
        });
        return true;
    };

    const runAddMeasuring = () => {
        const map = leafletMapContext.get();
        if (!map) return false;
        const center = map.getCenter();
        addQuestion({
            id: "measuring",
            data: defaultCustomQuestions.get()
                ? { lat: center.lat, lng: center.lng, type: "custom-measure" }
                : { lat: center.lat, lng: center.lng },
        });
        return true;
    };

    const runPasteQuestion = async () => {
        if (!navigator || !navigator.clipboard) {
            toast.error(t.questions.addDialog.clipboardUnsupported);
            return false;
        }

        try {
            await toast.promise(
                navigator.clipboard.readText().then((text) => {
                    const parsed = JSON.parse(text);
                    const question =
                        parsed &&
                        typeof parsed === "object" &&
                        !Array.isArray(parsed)
                            ? { ...parsed, key: Math.random() }
                            : parsed;

                    return addQuestion(question);
                }),
                {
                    pending: t.questions.addDialog.readingClipboard,
                    success: t.questions.addDialog.pastedQuestion,
                    error: t.questions.addDialog.noValidQuestion,
                },
                { autoClose: 1000 },
            );

            return true;
        } catch {
            return false;
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogTitle>{t.questions.addDialog.title}</DialogTitle>
                <DialogDescription>
                    {t.questions.addDialog.description}
                </DialogDescription>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <SidebarMenuButton
                        className="h-12 justify-center font-display text-lg font-bold uppercase tracking-wide hover:opacity-90 bg-question-radar text-question-radar-foreground hover:bg-question-radar hover:text-question-radar-foreground"
                        onClick={() => {
                            if (runAddRadius()) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.addRadius}
                    </SidebarMenuButton>
                    <SidebarMenuButton
                        className="h-12 justify-center font-display text-lg font-bold uppercase tracking-wide hover:opacity-90 bg-question-thermometer text-question-thermometer-foreground hover:bg-question-thermometer hover:text-question-thermometer-foreground"
                        onClick={() => {
                            if (runAddThermometer()) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.addThermometer}
                    </SidebarMenuButton>
                    <SidebarMenuButton
                        className="h-12 justify-center font-display text-lg font-bold uppercase tracking-wide hover:opacity-90 bg-question-tentacles text-question-tentacles-foreground hover:bg-question-tentacles hover:text-question-tentacles-foreground"
                        onClick={() => {
                            if (runAddTentacles()) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.addTentacles}
                    </SidebarMenuButton>
                    <SidebarMenuButton
                        className="h-12 justify-center font-display text-lg font-bold uppercase tracking-wide hover:opacity-90 bg-question-matching text-question-matching-foreground hover:bg-question-matching hover:text-question-matching-foreground dark:ring-1 dark:ring-white/40"
                        onClick={() => {
                            if (runAddMatching()) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.addMatching}
                    </SidebarMenuButton>
                    <SidebarMenuButton
                        className="h-12 justify-center font-display text-lg font-bold uppercase tracking-wide hover:opacity-90 bg-question-measuring text-question-measuring-foreground hover:bg-question-measuring hover:text-question-measuring-foreground"
                        onClick={() => {
                            if (runAddMeasuring()) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.addMeasuring}
                    </SidebarMenuButton>
                    <SidebarMenuButton
                        className="h-12 justify-center border border-border"
                        onClick={async () => {
                            const ok = await runPasteQuestion();
                            if (ok) setOpen(false);
                        }}
                        disabled={$isLoading}
                    >
                        {t.questions.addDialog.pasteQuestion}
                    </SidebarMenuButton>
                </div>
            </DialogContent>
        </Dialog>
    );
};
