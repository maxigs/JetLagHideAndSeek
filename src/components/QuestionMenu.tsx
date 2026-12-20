import { useStore } from "@nanostores/react";
import * as turf from "@turf/turf";
import { ChevronLeft } from "lucide-react";
import { toast } from "react-toastify";

import { getMessages, type Messages, useLanguage, useT } from "@/i18n";
import {
    addQuestion,
    defaultUnit,
    displayHidingZones,
    isLoading,
    leafletMapContext,
} from "@/lib/context";
import { mobileTab, questionMenuOpen } from "@/lib/mobile";
import { cn } from "@/lib/utils";
import type { DeepPartial, Question } from "@/maps/schema";

type Point = { lat: number; lng: number };

type Tile = {
    key: string;
    label: string;
    /** Station questions only work with hiding zones turned on */
    needsHidingZones?: boolean;
    create: (p: Point) => DeepPartial<Question>;
};

type Section = {
    id: "radius" | "thermometer" | "matching" | "measuring" | "tentacles";
    tiles: Tile[];
};

/** Classes per category; colours come from the --q-* variables in globals.css */
const SECTION_STYLE: Record<Section["id"], { tile: string; line: string }> = {
    radius: {
        tile: "bg-question-radar text-question-radar-foreground",
        line: "border-question-radar",
    },
    thermometer: {
        tile: "bg-question-thermometer text-question-thermometer-foreground",
        line: "border-question-thermometer",
    },
    matching: {
        tile: "bg-question-matching text-question-matching-foreground",
        line: "border-question-matching",
    },
    measuring: {
        tile: "bg-question-measuring text-question-measuring-foreground",
        line: "border-question-measuring",
    },
    tentacles: {
        tile: "bg-question-tentacles text-question-tentacles-foreground",
        line: "border-question-tentacles",
    },
};

/** Start at the phone's location; fall back to the map centre. */
const getStartPoint = async (): Promise<Point | null> => {
    const map = leafletMapContext.get();
    if (!map) {
        toast.error(getMessages().mobile.menu.noMap);
        return null;
    }
    const center = map.getCenter();
    const fallback = () => {
        toast.info(getMessages().mobile.menu.locationFallback, {
            toastId: "question-menu-location",
        });
        return { lat: center.lat, lng: center.lng };
    };

    if (!("geolocation" in navigator)) return fallback();

    try {
        const position = await toast.promise(
            new Promise<GeolocationPosition>((resolve, reject) =>
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 8000,
                    maximumAge: 60000,
                }),
            ),
            { pending: getMessages().mobile.menu.locating },
        );
        const point = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
        };
        if (!map.getBounds().contains([point.lat, point.lng])) {
            map.panTo([point.lat, point.lng]);
        }
        return point;
    } catch {
        return fallback();
    }
};

const buildSections = (
    t: Messages,
    unit: "miles" | "kilometers",
    format: (n: number) => string,
): Section[] => {
    const tile = t.mobile.tiles;
    const unitLabel = unit === "miles" ? "mi" : "km";
    const radarDistances =
        unit === "miles"
            ? [0.25, 0.5, 1, 3, 5, 10, 25, 50, 100]
            : [0.5, 1, 2, 5, 10, 25, 50, 100];
    const thermometerDistances =
        unit === "miles" ? [0.5, 3, 10, 50] : [1, 5, 15, 80];

    const matching = (
        key: string,
        type: string,
        needsHidingZones = false,
    ): Tile => ({
        key,
        label: tile[key],
        needsHidingZones,
        create: (p) =>
            ({ id: "matching", data: { ...p, type } }) as DeepPartial<Question>,
    });
    const measuring = (
        key: string,
        type: string,
        needsHidingZones = false,
    ): Tile => ({
        key,
        label: tile[key],
        needsHidingZones,
        create: (p) =>
            ({
                id: "measuring",
                data: { ...p, type },
            }) as DeepPartial<Question>,
    });
    const tentacle = (
        key: string,
        locationType: string,
        radius: number,
    ): Tile => ({
        key,
        label: tile[key],
        create: (p) =>
            ({
                id: "tentacles",
                data: { ...p, locationType, radius, unit: "miles" },
            }) as DeepPartial<Question>,
    });

    return [
        {
            id: "radius",
            tiles: [
                ...radarDistances.map((radius) => ({
                    key: `radar-${radius}`,
                    label: `${format(radius)} ${unitLabel}`,
                    create: (p: Point) =>
                        ({
                            id: "radius",
                            data: { ...p, radius, unit },
                        }) as DeepPartial<Question>,
                })),
                {
                    key: "radar-custom",
                    label: tile.custom,
                    create: (p: Point) =>
                        ({
                            id: "radius",
                            data: { ...p },
                        }) as DeepPartial<Question>,
                },
            ],
        },
        {
            id: "thermometer",
            tiles: thermometerDistances.map((distance) => ({
                key: `thermometer-${distance}`,
                label: `${format(distance)} ${unitLabel}`,
                create: (p: Point) => {
                    // B starts east of A at the chosen distance; drag it to where you went
                    const destination = turf.destination(
                        [p.lng, p.lat],
                        distance,
                        90,
                        { units: unit },
                    );
                    return {
                        id: "thermometer",
                        data: {
                            latA: p.lat,
                            lngA: p.lng,
                            latB: destination.geometry.coordinates[1],
                            lngB: destination.geometry.coordinates[0],
                        },
                    } as DeepPartial<Question>;
                },
            })),
        },
        {
            id: "matching",
            tiles: [
                matching("airport", "airport"),
                matching("bigCity", "major-city"),
                matching("zone", "zone"),
                matching("zoneLetter", "letter-zone"),
                matching("trainLine", "same-train-line", true),
                matching("nameLength", "same-length-station", true),
                matching("firstLetter", "same-first-letter-station", true),
                matching("park", "park-full"),
                matching("museum", "museum-full"),
                matching("zoo", "zoo-full"),
                matching("aquarium", "aquarium-full"),
                matching("themePark", "theme_park-full"),
                matching("hospital", "hospital-full"),
                matching("cinema", "cinema-full"),
                matching("library", "library-full"),
                matching("mountain", "peak-full"),
                matching("golfCourse", "golf_course-full"),
                matching("consulate", "consulate-full"),
                matching("customZone", "custom-zone"),
                matching("customPoints", "custom-points"),
            ],
        },
        {
            id: "measuring",
            tiles: [
                measuring("coastline", "coastline"),
                measuring("airport", "airport"),
                measuring("bigCity", "city"),
                measuring("highSpeedRail", "highspeed-measure-shinkansen"),
                measuring("border", "admin-measure"),
                measuring("station", "rail-measure", true),
                measuring("mcdonalds", "mcdonalds", true),
                measuring("sevenEleven", "seven11", true),
                measuring("park", "park-full"),
                measuring("museum", "museum-full"),
                measuring("zoo", "zoo-full"),
                measuring("aquarium", "aquarium-full"),
                measuring("themePark", "theme_park-full"),
                measuring("hospital", "hospital-full"),
                measuring("cinema", "cinema-full"),
                measuring("library", "library-full"),
                measuring("mountain", "peak-full"),
                measuring("golfCourse", "golf_course-full"),
                measuring("consulate", "consulate-full"),
                measuring("custom", "custom-measure"),
            ],
        },
        {
            id: "tentacles",
            tiles: [
                tentacle("themePark", "theme_park", 15),
                tentacle("zoo", "zoo", 15),
                tentacle("aquarium", "aquarium", 15),
                tentacle("museum", "museum", 1),
                tentacle("hospital", "hospital", 1),
                tentacle("cinema", "cinema", 1),
                tentacle("library", "library", 1),
                {
                    key: "tentacles-custom",
                    label: tile.custom,
                    create: (p) =>
                        ({
                            id: "tentacles",
                            data: { ...p, locationType: "custom", places: [] },
                        }) as DeepPartial<Question>,
                },
            ],
        },
    ];
};

/** Full-screen question menu for phones, after the home game's question menu. */
export const QuestionMenu = () => {
    const t = useT();
    const language = useLanguage();
    const open = useStore(questionMenuOpen);
    const $isLoading = useStore(isLoading);
    const $displayHidingZones = useStore(displayHidingZones);
    const $defaultUnit = useStore(defaultUnit);

    if (!open) return null;

    const unit = $defaultUnit === "miles" ? "miles" : "kilometers";
    const numberFormat = new Intl.NumberFormat(language, {
        maximumFractionDigits: 2,
    });
    const format = (n: number) =>
        n === 0.25 ? "¼" : n === 0.5 ? "½" : numberFormat.format(n);
    const sections = buildSections(t, unit, format);

    const pick = async (tile: Tile) => {
        const point = await getStartPoint();
        if (!point) return;
        addQuestion(tile.create(point));
        questionMenuOpen.set(false);
        mobileTab.set("questions");
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="question-menu-title"
            className="fixed inset-0 z-1045 flex flex-col bg-background text-foreground md:hidden"
        >
            <header className="grid h-16 shrink-0 grid-cols-[44px_1fr_44px] items-center bg-primary px-2 text-primary-foreground">
                <button
                    type="button"
                    onClick={() => questionMenuOpen.set(false)}
                    aria-label={t.mobile.menu.back}
                    className="flex size-11 items-center justify-center rounded-md"
                >
                    <ChevronLeft className="size-6" strokeWidth={3} />
                </button>
                <h1
                    id="question-menu-title"
                    className="text-center font-display text-2xl font-black uppercase tracking-tight"
                >
                    {t.mobile.menu.title}
                </h1>
                <span />
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-8">
                <p className="px-4 pb-1 pt-4 text-[15px] text-muted-foreground">
                    {t.mobile.menu.intro}
                </p>
                {sections.map((section) => {
                    const style = SECTION_STYLE[section.id];
                    const hasLocked =
                        !$displayHidingZones &&
                        section.tiles.some((tile) => tile.needsHidingZones);
                    return (
                        <section
                            key={section.id}
                            aria-labelledby={`menu-${section.id}`}
                            className="flex flex-col gap-3 px-4 pt-5"
                        >
                            <div
                                className={cn(
                                    "flex flex-col border-b-4 pb-2",
                                    style.line,
                                )}
                            >
                                <h2
                                    id={`menu-${section.id}`}
                                    className="font-display text-2xl font-black uppercase leading-none"
                                >
                                    {t.questions.titles[section.id]}
                                </h2>
                                <span className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
                                    {t.mobile.menu.subs[section.id]}
                                </span>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {section.tiles.map((tile) => {
                                    const locked =
                                        tile.needsHidingZones &&
                                        !$displayHidingZones;
                                    return (
                                        <button
                                            key={tile.key}
                                            type="button"
                                            disabled={$isLoading || locked}
                                            onClick={() => pick(tile)}
                                            className={cn(
                                                "flex h-[72px] items-center justify-center rounded-lg p-1 text-center font-display font-bold leading-tight hyphens-auto wrap-break-word transition-opacity active:opacity-80 disabled:opacity-40",
                                                section.id === "radius" ||
                                                    section.id === "thermometer"
                                                    ? "text-lg"
                                                    : "text-[13px]",
                                                style.tile,
                                            )}
                                        >
                                            {tile.label}
                                        </button>
                                    );
                                })}
                            </div>
                            {hasLocked && (
                                <p className="text-sm text-muted-foreground">
                                    {t.mobile.menu.needsHidingZones}
                                </p>
                            )}
                        </section>
                    );
                })}
            </div>
        </div>
    );
};
