import { useStore } from "@nanostores/react";
import {
    ChevronsUpDown,
    LucideCircleDashed,
    LucideMinusSquare,
    LucidePlusSquare,
    LucideX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BsCircleFill } from "react-icons/bs";
import { toast } from "react-toastify";

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useTutorialStep } from "@/hooks/use-tutorial-step";
import { useDebounce } from "@/hooks/useDebounce";
import { getMessages, useT } from "@/i18n";
import {
    additionalMapGeoLocations,
    isLoading,
    mapGeoJSON,
    mapGeoLocation,
    polyGeoJSON,
    questions,
} from "@/lib/context";
import { roomGame } from "@/lib/room-game";
import { cn } from "@/lib/utils";
import {
    CacheType,
    clearCache,
    determineName,
    geocode,
    type OpenStreetMap,
} from "@/maps/api";

import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./ui/tooltip";

export const PlacePicker = ({
    className = "",
}: {
    value?: OpenStreetMap | null;
    debounce?: number;
    placeholder?: string;
    language?: string;
    className?: string;
}) => {
    const $mapGeoLocation = useStore(mapGeoLocation);
    const $additionalMapGeoLocations = useStore(additionalMapGeoLocations);
    const $polyGeoJSON = useStore(polyGeoJSON);
    const $isLoading = useStore(isLoading);
    // Game rooms: the host sets the play area in the lobby, fixed in a game
    const $roomGame = useStore(roomGame);
    const roomLocked = !!$roomGame && (!$roomGame.isHost || $roomGame.playing);
    const [open, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const debouncedValue = useDebounce<string>(inputValue);
    const t = useT();

    // The latest search result, with the query it belongs to. Results,
    // loading and error are derived from it, and an older, slower response
    // cannot overwrite a newer one.
    const [search, setSearch] = useState<{
        query: string;
        results: OpenStreetMap[];
        failed: boolean;
    }>({ query: "", results: [], failed: false });

    useEffect(() => {
        if (debouncedValue === "") return;
        let cancelled = false;
        geocode(debouncedValue, "en")
            .then((x) => {
                if (!cancelled) {
                    setSearch({
                        query: debouncedValue,
                        results: x,
                        failed: false,
                    });
                }
            })
            .catch((e) => {
                console.log(e);
                if (!cancelled) {
                    setSearch({
                        query: debouncedValue,
                        results: [],
                        failed: true,
                    });
                }
            });
        return () => {
            cancelled = true;
        };
    }, [debouncedValue]);

    const searchDone = search.query === debouncedValue;
    const results = debouncedValue !== "" && searchDone ? search.results : [];
    const searching = debouncedValue !== "" && !searchDone;
    const error = debouncedValue !== "" && searchDone && search.failed;

    const _placeLabels = results.map((r) => determineName(r));
    const _placeLabelCounts: Record<string, number> = {};
    _placeLabels.forEach((l) => {
        _placeLabelCounts[l] = (_placeLabelCounts[l] || 0) + 1;
    });
    const _placeSeen: Record<string, number> = {};

    return (
        <Popover
            open={useTutorialStep(open, ["locationManagement"])}
            onOpenChange={setOpen}
        >
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn("w-[300px] justify-between", className)}
                    data-tutorial-id="place-picker"
                    disabled={roomLocked}
                    title={
                        roomLocked
                            ? $roomGame?.playing
                                ? t.mobile.room.game.locked
                                : t.mobile.room.game.lobbyGuest
                            : undefined
                    }
                >
                    {$polyGeoJSON
                        ? t.map.placePicker.polygonSelected
                        : $mapGeoLocation &&
                            $mapGeoLocation.properties &&
                            $mapGeoLocation.properties.name
                          ? [
                                $mapGeoLocation,
                                ...$additionalMapGeoLocations.map(
                                    (x) => x.location,
                                ),
                            ]
                                .map((location) => determineName(location))
                                .join("; ")
                          : t.map.placePicker.hidingBounds}
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[300px] p-0 light"
                data-tutorial-id="place-picker-content"
            >
                <div
                    className={cn(
                        "font-normal flex flex-col",
                        $polyGeoJSON && "bg-muted text-muted-foreground",
                    )}
                >
                    {[
                        { location: $mapGeoLocation, added: true, base: true },
                        ...$additionalMapGeoLocations,
                    ].map((location, index) => (
                        <div
                            className={cn(
                                "flex justify-between items-center px-3 py-2",
                                index % 2 === 1 && "bg-muted",
                                !$polyGeoJSON &&
                                    "transition-colors duration-200 hover:bg-accent",
                            )}
                            key={determineName(location.location)}
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <span className="relative h-6 w-9 shrink-0 text-foreground">
                                                <BsCircleFill className="absolute size-6" />
                                                {location.added ? (
                                                    <BsCircleFill className="absolute left-3 size-6" />
                                                ) : (
                                                    <LucideCircleDashed className="absolute left-3 size-6 rounded-full bg-background" />
                                                )}
                                            </span>
                                        </TooltipTrigger>

                                        <TooltipContent>
                                            {location.added
                                                ? t.map.placePicker
                                                      .includedLocation
                                                : t.map.placePicker
                                                      .excludedLocation}
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <span className="truncate">
                                    {determineName(location.location)}
                                </span>
                            </div>
                            <div
                                className={cn(
                                    "flex shrink-0 flex-row gap-2 *:stroke-[1.5]",
                                    $polyGeoJSON && "hidden",
                                )}
                            >
                                {!location.base &&
                                    (location.added ? (
                                        <LucidePlusSquare
                                            className={cn(
                                                "text-green-700 dark:text-green-400 cursor-pointer",
                                                $isLoading &&
                                                    "text-muted-foreground cursor-not-allowed",
                                            )}
                                            onClick={() => {
                                                if ($isLoading) return;

                                                location.added = false;

                                                additionalMapGeoLocations.set([
                                                    ...$additionalMapGeoLocations,
                                                ]);
                                                mapGeoJSON.set(null);
                                                polyGeoJSON.set(null);
                                                questions.set([
                                                    ...questions.get(),
                                                ]);
                                            }}
                                        />
                                    ) : (
                                        <LucideMinusSquare
                                            className={cn(
                                                "text-red-700 dark:text-red-400 cursor-pointer",
                                                $isLoading &&
                                                    "text-muted-foreground cursor-not-allowed",
                                            )}
                                            onClick={() => {
                                                if ($isLoading) return;

                                                location.added = true;

                                                additionalMapGeoLocations.set([
                                                    ...$additionalMapGeoLocations,
                                                ]);
                                                mapGeoJSON.set(null);
                                                polyGeoJSON.set(null);
                                                questions.set([
                                                    ...questions.get(),
                                                ]);
                                            }}
                                        />
                                    ))}
                                <LucideX
                                    className={cn(
                                        "scale-[90%] text-muted-foreground cursor-pointer hover:bg-accent rounded-full transition-colors duration-200",
                                    )}
                                    onClick={() => {
                                        if (location.base) {
                                            const addedLocations =
                                                $additionalMapGeoLocations.filter(
                                                    (x) => x.added === true,
                                                );

                                            if (addedLocations.length > 0) {
                                                addedLocations[0].base = true;
                                                additionalMapGeoLocations.set(
                                                    additionalMapGeoLocations
                                                        .get()
                                                        .filter(
                                                            (x) =>
                                                                x.base !== true,
                                                        ),
                                                );
                                                mapGeoLocation.set(
                                                    addedLocations[0].location,
                                                );
                                            } else {
                                                return toast.error(
                                                    getMessages().map
                                                        .placePicker
                                                        .addAnotherLocation,
                                                    {
                                                        autoClose: 3000,
                                                    },
                                                );
                                            }
                                        } else {
                                            additionalMapGeoLocations.set(
                                                $additionalMapGeoLocations.filter(
                                                    (x) =>
                                                        x.location.properties
                                                            .osm_id !==
                                                        location.location
                                                            .properties.osm_id,
                                                ),
                                            );
                                        }

                                        mapGeoJSON.set(null);
                                        polyGeoJSON.set(null);
                                        questions.set([...questions.get()]);
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
                <Separator className="h-[0.5px]" />
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder={t.map.placePicker.searchPlace}
                        onKeyUp={(x) => {
                            setInputValue(x.currentTarget.value);
                        }}
                    />
                    <CommandList>
                        <CommandEmpty>
                            {searching ? (
                                <>{t.map.placePicker.loading}</>
                            ) : error ? (
                                <>
                                    <a
                                        href="https://github.com/komoot/photon"
                                        className="text-link underline"
                                    >
                                        Photon
                                    </a>{" "}
                                    {t.map.placePicker.photonDown}
                                </>
                            ) : (
                                t.map.placePicker.noLocationsFound
                            )}
                        </CommandEmpty>
                        <CommandGroup>
                            {results.map((result) => (
                                <CommandItem
                                    key={`${result.properties.osm_id}${result.properties.name}`}
                                    onSelect={() => {
                                        additionalMapGeoLocations.set([
                                            ...additionalMapGeoLocations.get(),
                                            {
                                                added: true,
                                                location: result,
                                                base: false,
                                            },
                                        ]);

                                        mapGeoJSON.set(null);
                                        polyGeoJSON.set(null);
                                        questions.set([...questions.get()]);
                                    }}
                                    className="cursor-pointer"
                                >
                                    {(() => {
                                        const _label = determineName(result);
                                        const _num = (_placeSeen[_label] =
                                            (_placeSeen[_label] || 0) + 1);
                                        return _placeLabelCounts[_label] > 1
                                            ? `${_label} (${_num})`
                                            : _label;
                                    })()}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                    <Button
                        variant="outline"
                        className="font-normal bg-muted hover:bg-accent"
                        onClick={() => {
                            mapGeoJSON.set(null);
                            polyGeoJSON.set(null);
                            questions.set([]);
                            clearCache(CacheType.ZONE_CACHE);
                        }}
                    >
                        {t.map.placePicker.clearQuestionsAndCache}
                    </Button>
                    {$polyGeoJSON && (
                        <Button
                            variant="outline"
                            className="font-normal hover:bg-accent"
                            onClick={() => {
                                polyGeoJSON.set(null);
                                mapGeoJSON.set(null);
                                questions.set([...questions.get()]);
                            }}
                        >
                            {t.map.placePicker.reusePresetLocations}
                        </Button>
                    )}
                </Command>
            </PopoverContent>
        </Popover>
    );
};
