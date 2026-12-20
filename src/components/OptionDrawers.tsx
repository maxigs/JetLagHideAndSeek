import { useStore } from "@nanostores/react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";
import { getMessages, language, LANGUAGES, useLanguage, useT } from "@/i18n";
import {
    allowGooglePlusCodes,
    animateMapMovements,
    autoSave,
    autoZoom,
    baseTileLayer,
    customInitPreference,
    defaultCustomQuestions,
    defaultUnit,
    followMe,
    hiderMode,
    hidingRadiusUnits,
    hidingZone,
    leafletMapContext,
    overpassCustomHost,
    overpassHost,
    permanentOverlay,
    planningModeEnabled,
    questions,
    save,
    showTutorial,
    thunderforestApiKey,
    triggerLocalRefresh,
} from "@/lib/context";
import {
    loadFromFile,
    loadGameFromUrlParams,
    loadHidingZone,
    saveToFile,
    shareHidingZone,
} from "@/lib/game-file";
import { optionsOpen } from "@/lib/mobile";
import { setTheme, theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { OVERPASS_HOSTS } from "@/maps/api/constants";

import { LatitudeLongitude } from "./LatLngPicker";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { Separator } from "./ui/separator";
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "./ui/sidebar-l";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";
import { UnitSelect } from "./UnitSelect";

export const OptionDrawers = ({ className }: { className?: string }) => {
    useStore(triggerLocalRefresh);
    const t = useT();
    const $theme = useStore(theme);
    const $language = useLanguage();
    const $defaultCustomQuestions = useStore(defaultCustomQuestions);
    const $allowGooglePlusCodes = useStore(allowGooglePlusCodes);
    const $defaultUnit = useStore(defaultUnit);
    const $animateMapMovements = useStore(animateMapMovements);
    const $autoZoom = useStore(autoZoom);
    const $hiderMode = useStore(hiderMode);
    const $autoSave = useStore(autoSave);
    const $hidingZone = useStore(hidingZone);
    const $planningMode = useStore(planningModeEnabled);
    const $baseTileLayer = useStore(baseTileLayer);
    const $thunderforestApiKey = useStore(thunderforestApiKey);
    const $followMe = useStore(followMe);
    const $customInitPref = useStore(customInitPreference);
    const $overpassHost = useStore(overpassHost);
    const $overpassCustomHost = useStore(overpassCustomHost);
    const lastDefaultUnitRef = useRef($defaultUnit);
    const hasSyncedInitialUnitRef = useRef(false);
    const isOptionsOpen = useStore(optionsOpen);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const currentDefault = $defaultUnit;

        if (!hasSyncedInitialUnitRef.current) {
            hasSyncedInitialUnitRef.current = true;
            if (hidingRadiusUnits.get() !== currentDefault) {
                hidingRadiusUnits.set(currentDefault);
            }
        } else if (lastDefaultUnitRef.current !== currentDefault) {
            hidingRadiusUnits.set(currentDefault);
        }

        lastDefaultUnitRef.current = currentDefault;
    }, [$defaultUnit]);

    // Load a game shared by link (once, on page load)
    useEffect(() => {
        loadGameFromUrlParams();
    }, []);

    return (
        <div
            className={cn(
                "flex justify-end gap-2 max-[412px]:mb-4! max-[640px]:overflow-x-auto max-[640px]:w-[85vw] max-[640px]:justify-start max-[640px]:[&>button]:shrink-0 max-[640px]:[&>div]:shrink-0 max-[640px]:pb-1",
                className,
            )}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) loadFromFile(file);
                    e.target.value = "";
                }}
            />
            <Button
                className="shadow-md"
                onClick={saveToFile}
                title={t.options.optionDrawers.saveFileTitle}
            >
                {t.options.optionDrawers.saveFile}
            </Button>
            <Button
                className="shadow-md"
                onClick={() => fileInputRef.current?.click()}
                title={t.options.optionDrawers.loadFileTitle}
            >
                {t.options.optionDrawers.loadFile}
            </Button>
            <Button
                className="shadow-md"
                onClick={shareHidingZone}
                data-tutorial-id="share-questions-button"
            >
                {t.options.optionDrawers.share}
            </Button>
            <Button
                className="w-24 shadow-md"
                onClick={() => {
                    showTutorial.set(true);
                }}
            >
                {t.options.optionDrawers.tutorial}
            </Button>
            <Drawer
                open={isOptionsOpen}
                onOpenChange={(open) => optionsOpen.set(open)}
            >
                <DrawerTrigger className="w-24" asChild>
                    <Button
                        className="w-24 shadow-md"
                        data-tutorial-id="option-questions-button"
                    >
                        {t.options.optionDrawers.options}
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <div className="flex flex-col items-center gap-4 mb-4">
                        <DrawerHeader>
                            <DrawerTitle className="text-4xl font-semibold font-display">
                                {t.options.optionDrawers.options}
                            </DrawerTitle>
                        </DrawerHeader>
                        {/* Phones: these buttons sit on the map on desktop */}
                        <div className="grid w-full grid-cols-3 gap-2 px-4 md:hidden">
                            <Button
                                variant="outline"
                                className="h-12"
                                onClick={() => {
                                    optionsOpen.set(false);
                                    showTutorial.set(true);
                                }}
                            >
                                {t.options.optionDrawers.tutorial}
                            </Button>
                            <Button
                                variant="outline"
                                className="h-12"
                                onClick={saveToFile}
                                title={t.options.optionDrawers.saveFileTitle}
                            >
                                {t.options.optionDrawers.saveFile}
                            </Button>
                            <Button
                                variant="outline"
                                className="h-12"
                                onClick={() => fileInputRef.current?.click()}
                                title={t.options.optionDrawers.loadFileTitle}
                            >
                                {t.options.optionDrawers.loadFile}
                            </Button>
                        </div>
                        <div className="overflow-y-scroll max-h-[40vh] max-md:max-h-[55svh] flex flex-col items-center gap-4 max-w-[1000px] px-12 max-md:px-4">
                            <Label>{t.common.language}</Label>
                            <Select
                                trigger={t.common.language}
                                options={LANGUAGES}
                                value={$language}
                                onValueChange={(v) => language.set(v)}
                            />
                            <Label>{t.common.colorMode}</Label>
                            <ToggleGroup
                                type="single"
                                variant="outline"
                                value={$theme}
                                onValueChange={(v) => {
                                    if (v === "light" || v === "dark") {
                                        setTheme(v);
                                    }
                                }}
                                className="gap-2"
                            >
                                <ToggleGroupItem
                                    value="light"
                                    aria-label={t.common.bright}
                                    className="gap-2 px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                                >
                                    <SunIcon className="size-4" />
                                    {t.common.bright}
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                    value="dark"
                                    aria-label={t.common.dark}
                                    className="gap-2 px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                                >
                                    <MoonIcon className="size-4" />
                                    {t.common.dark}
                                </ToggleGroupItem>
                            </ToggleGroup>
                            <Separator className="bg-border w-[280px]" />
                            <div className="flex flex-row max-[330px]:flex-col gap-4">
                                <Button
                                    onClick={() => {
                                        if (!navigator || !navigator.clipboard)
                                            return toast.error(
                                                getMessages().options.toasts
                                                    .clipboardNotSupported,
                                            );
                                        navigator.clipboard.writeText(
                                            JSON.stringify($hidingZone),
                                        );
                                        toast.success(
                                            getMessages().options.toasts
                                                .hidingZoneCopied,
                                            {
                                                autoClose: 2000,
                                            },
                                        );
                                    }}
                                >
                                    {t.options.optionDrawers.copyHidingZone}
                                </Button>
                                <Button
                                    onClick={() => {
                                        if (!navigator || !navigator.clipboard)
                                            return toast.error(
                                                getMessages().options.toasts
                                                    .clipboardNotSupported,
                                            );
                                        navigator.clipboard
                                            .readText()
                                            .then(loadHidingZone);
                                    }}
                                >
                                    {t.options.optionDrawers.pasteHidingZone}
                                </Button>
                            </div>
                            <Separator className="bg-border w-[280px]" />
                            <Label>{t.options.optionDrawers.defaultUnit}</Label>
                            <UnitSelect
                                unit={$defaultUnit}
                                onChange={defaultUnit.set}
                            />
                            <Separator className="bg-border w-[280px]" />
                            <Label>
                                {
                                    t.options.optionDrawers
                                        .newCustomQuestionDefaults
                                }
                            </Label>
                            <Select
                                trigger={
                                    t.options.optionDrawers
                                        .newCustomDefaultTrigger
                                }
                                options={{
                                    ask: t.options.optionDrawers.customInit.ask,
                                    blank: t.options.optionDrawers.customInit
                                        .blank,
                                    prefill:
                                        t.options.optionDrawers.customInit
                                            .prefill,
                                }}
                                value={$customInitPref}
                                onValueChange={(v) =>
                                    customInitPreference.set(v as any)
                                }
                            />
                            <Separator className="bg-border w-[280px]" />
                            <Label>
                                {t.options.optionDrawers.baseMapStyle}
                            </Label>
                            <Select
                                trigger={t.options.optionDrawers.baseMapStyle}
                                options={{
                                    voyager: "CARTO Voyager",
                                    light: "CARTO Light",
                                    dark: "CARTO Dark",
                                    transport: "Thunderforest Transport",
                                    neighbourhood:
                                        "Thunderforest Neighbourhood",
                                    osmcarto: "OpenStreetMap Carto",
                                }}
                                value={$baseTileLayer}
                                onValueChange={(v) =>
                                    baseTileLayer.set(v as any)
                                }
                            />
                            <div className="flex flex-col items-center gap-2">
                                <Label>
                                    {
                                        t.options.optionDrawers
                                            .thunderforestApiKey
                                    }
                                </Label>
                                <Input
                                    type="text"
                                    value={$thunderforestApiKey}
                                    id="thunderforestApiKey"
                                    onChange={(e) =>
                                        thunderforestApiKey.set(e.target.value)
                                    }
                                    placeholder={
                                        t.options.optionDrawers
                                            .thunderforestApiKeyPlaceholder
                                    }
                                />
                                <p className="text-xs text-muted-foreground">
                                    {
                                        t.options.optionDrawers
                                            .thunderforestHelpBefore
                                    }{" "}
                                    <a
                                        href="https://manage.thunderforest.com/users/sign_up?price=hobby-project-usd"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-link underline cursor-pointer"
                                    >
                                        {
                                            t.options.optionDrawers
                                                .thunderforestHelpLink
                                        }
                                    </a>{" "}
                                    {
                                        t.options.optionDrawers
                                            .thunderforestHelpAfter
                                    }
                                </p>
                            </div>
                            <Separator className="bg-border w-[280px]" />
                            <Label>
                                {t.options.optionDrawers.overpassApiHost}
                            </Label>
                            <Select
                                trigger={
                                    t.options.optionDrawers
                                        .overpassApiHostTrigger
                                }
                                options={{
                                    ...Object.fromEntries(
                                        Object.entries(OVERPASS_HOSTS).map(
                                            ([label, url]) => [
                                                url,
                                                t.options.optionDrawers
                                                    .overpassHostLabels[url] ??
                                                    label,
                                            ],
                                        ),
                                    ),
                                    custom: t.options.optionDrawers
                                        .overpassCustomUrl,
                                }}
                                value={$overpassHost}
                                onValueChange={(v) =>
                                    overpassHost.set(v as any)
                                }
                            />
                            {$overpassHost === "custom" && (
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <Input
                                        type="text"
                                        value={$overpassCustomHost}
                                        onChange={(e) =>
                                            overpassCustomHost.set(
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://your-overpass-instance/api/interpreter"
                                    />
                                </div>
                            )}
                            <p className="text-xs text-muted-foreground text-center">
                                {$overpassHost === "custom"
                                    ? t.options.optionDrawers
                                          .overpassCustomFallbackNote
                                    : t.options.optionDrawers
                                          .overpassFallbackNote}
                            </p>
                            <Separator className="bg-border w-[280px]" />
                            <Label>
                                {t.options.optionDrawers.permanentMapOverlay}
                            </Label>
                            <div className="flex flex-row max-[330px]:flex-col gap-4">
                                <Button
                                    onClick={() => permanentOverlay.set(null)}
                                >
                                    {t.options.optionDrawers.removeOverlay}
                                </Button>
                                <Button
                                    onClick={async () => {
                                        if (!navigator || !navigator.clipboard)
                                            return toast.error(
                                                getMessages().options.toasts
                                                    .clipboardNotSupported,
                                            );

                                        try {
                                            const clipboard =
                                                await navigator.clipboard.readText();
                                            const geojson =
                                                JSON.parse(clipboard);
                                            permanentOverlay.set(geojson);
                                        } catch (e) {
                                            toast.error(
                                                getMessages().options.toasts.invalidOverlay(
                                                    e,
                                                ),
                                            );
                                        }
                                    }}
                                >
                                    {t.options.optionDrawers.pasteGeoJSON}
                                </Button>
                            </div>
                            <Separator className="bg-border w-[280px]" />
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {
                                        t.options.optionDrawers
                                            .animateMapMovements
                                    }
                                </label>
                                <Checkbox
                                    checked={$animateMapMovements}
                                    onCheckedChange={() => {
                                        animateMapMovements.set(
                                            !$animateMapMovements,
                                        );
                                    }}
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {t.options.optionDrawers.enablePlanningMode}
                                </label>
                                <Checkbox
                                    checked={$planningMode}
                                    onCheckedChange={() => {
                                        if ($planningMode === true) {
                                            const map = leafletMapContext.get();

                                            if (map) {
                                                map.eachLayer((layer: any) => {
                                                    if (
                                                        layer.questionKey ||
                                                        layer.questionKey === 0
                                                    ) {
                                                        map.removeLayer(layer);
                                                    }
                                                });
                                            }
                                        } else {
                                            questions.set([...questions.get()]); // I think that this should always be auto-saved
                                        }

                                        planningModeEnabled.set(!$planningMode);
                                    }}
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {t.options.optionDrawers.autoSave}
                                </label>
                                <Checkbox
                                    checked={$autoSave}
                                    onCheckedChange={() =>
                                        autoSave.set(!$autoSave)
                                    }
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {t.options.optionDrawers.autoZoom}
                                </label>
                                <Checkbox
                                    checked={$autoZoom}
                                    onCheckedChange={() =>
                                        autoZoom.set(!$autoZoom)
                                    }
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {t.options.optionDrawers.followMe}
                                </label>
                                <Checkbox
                                    checked={$followMe}
                                    onCheckedChange={() =>
                                        followMe.set(!$followMe)
                                    }
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {
                                        t.options.optionDrawers
                                            .defaultToCustomQuestions
                                    }
                                </label>
                                <Checkbox
                                    checked={$defaultCustomQuestions}
                                    onCheckedChange={() =>
                                        defaultCustomQuestions.set(
                                            !$defaultCustomQuestions,
                                        )
                                    }
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {
                                        t.options.optionDrawers
                                            .allowGooglePlusCodes
                                    }
                                </label>
                                <Checkbox
                                    checked={$allowGooglePlusCodes}
                                    onCheckedChange={() =>
                                        allowGooglePlusCodes.set(
                                            !$allowGooglePlusCodes,
                                        )
                                    }
                                />
                            </div>
                            <div className="flex flex-row items-center gap-2">
                                <label className="text-2xl font-semibold font-display">
                                    {t.options.optionDrawers.hiderMode}
                                </label>
                                <Checkbox
                                    checked={!!$hiderMode}
                                    onCheckedChange={() => {
                                        if ($hiderMode === false) {
                                            const $leafletMapContext =
                                                leafletMapContext.get();

                                            if ($leafletMapContext) {
                                                const center =
                                                    $leafletMapContext.getCenter();
                                                hiderMode.set({
                                                    latitude: center.lat,
                                                    longitude: center.lng,
                                                });
                                            } else {
                                                hiderMode.set({
                                                    latitude: 0,
                                                    longitude: 0,
                                                });
                                            }
                                        } else {
                                            hiderMode.set(false);
                                        }
                                    }}
                                />
                            </div>
                            {$hiderMode !== false && (
                                <SidebarMenu>
                                    <LatitudeLongitude
                                        latitude={$hiderMode.latitude}
                                        longitude={$hiderMode.longitude}
                                        inlineEdit
                                        onChange={(latitude, longitude) => {
                                            $hiderMode.latitude =
                                                latitude ?? $hiderMode.latitude;
                                            $hiderMode.longitude =
                                                longitude ??
                                                $hiderMode.longitude;

                                            if ($autoSave) {
                                                hiderMode.set({
                                                    ...$hiderMode,
                                                });
                                            } else {
                                                triggerLocalRefresh.set(
                                                    Math.random(),
                                                );
                                            }
                                        }}
                                        label={
                                            t.options.optionDrawers
                                                .hiderLocation
                                        }
                                    />
                                    {!autoSave && (
                                        <SidebarMenuItem>
                                            <SidebarMenuButton
                                                className="bg-primary text-primary-foreground p-2 rounded-md font-semibold font-display transition-shadow duration-500 mt-2"
                                                onClick={save}
                                            >
                                                {t.common.save}
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    )}
                                </SidebarMenu>
                            )}
                        </div>
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    );
};
