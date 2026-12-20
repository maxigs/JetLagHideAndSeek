/**
 * Loading, saving and sharing the whole game state (play area, questions,
 * stations, presets). Used by the options drawer.
 */
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";
import { toast } from "react-toastify";
import { type z, ZodError } from "zod";

import {
    additionalMapGeoLocations,
    alwaysUsePastebin,
    customPresets,
    customStations,
    disabledStations,
    displayHidingZonesOptions,
    hidingRadius,
    hidingRadiusUnits,
    hidingZone,
    includeDefaultStations,
    mapGeoJSON,
    mapGeoLocation,
    pastebinApiKey,
    permanentOverlay,
    polyGeoJSON,
    questions,
    useCustomStations,
} from "@/lib/context";
import {
    type GameFile,
    MAX_GAME_TEXT_LENGTH,
    parseGameFile,
    type presetSchema,
} from "@/lib/game-schema";
import {
    compress,
    decompress,
    fetchFromPastebin,
    readResponseText,
    shareOrFallback,
    uploadToPastebin,
} from "@/lib/utils";
import type {
    AdditionalMapGeoLocations,
    OpenStreetMap,
} from "@/maps/api/types";

export const HIDING_ZONE_URL_PARAM = "hz";
export const HIDING_ZONE_COMPRESSED_URL_PARAM = "hzc";
export const PASTEBIN_URL_PARAM = "pb";
export const FETCH_URL_PARAM = "url";

/** Short, readable reason for a failed load (zod errors can be huge) */
const describeError = (error: unknown): string => {
    if (error instanceof ZodError) {
        const issue = error.issues[0];
        return issue
            ? `${issue.path.join(".") || "data"}: ${issue.message}`
            : error.message;
    }
    return error instanceof Error ? error.message : String(error);
};

const newPresetId = () =>
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : String(Date.now()) + Math.random();

/** Add incoming presets to the saved ones; same id replaces, others are kept */
const mergePresets = (incoming: z.infer<typeof presetSchema>[]) => {
    const byId = new Map(customPresets.get().map((p) => [p.id, p]));
    for (const p of incoming) {
        const id = p.id ?? newPresetId();
        byId.set(id, {
            id,
            name: p.name ?? "Imported preset",
            type: p.type ?? "custom",
            data: p.data,
            createdAt: p.createdAt ?? new Date().toISOString(),
        });
    }
    customPresets.set([...byId.values()]);
    toast.info(`Imported ${incoming.length} preset(s)`);
};

/** Put a validated game into state (and so into localStorage) */
const applyGame = (game: GameFile) => {
    if (game.type === "FeatureCollection") {
        const polygons = {
            type: "FeatureCollection",
            features: game.features,
        } as FeatureCollection<Polygon | MultiPolygon>;
        questions.set(game.questions);
        mapGeoJSON.set(polygons);
        polyGeoJSON.set(polygons);
    } else {
        // Questions and presets are stored on their own, not in the place
        const properties: Record<string, unknown> = { ...game.properties };
        delete properties.questions;
        delete properties.isHidingZone;
        delete properties.presets;
        questions.set(game.properties.questions);
        mapGeoLocation.set({
            type: game.type,
            geometry: game.geometry,
            properties,
        } as unknown as OpenStreetMap);
        mapGeoJSON.set(null);
        polyGeoJSON.set(null);
        additionalMapGeoLocations.set(
            (game.alternateLocations ??
                []) as unknown as AdditionalMapGeoLocations[],
        );
    }

    const incomingPresets =
        game.presets ??
        (game.type === "Feature" ? game.properties.presets : undefined);
    if (incomingPresets?.length) mergePresets(incomingPresets);

    if (game.disabledStations) disabledStations.set(game.disabledStations);
    if (game.hidingRadius !== undefined) hidingRadius.set(game.hidingRadius);
    if (game.hidingRadiusUnits) hidingRadiusUnits.set(game.hidingRadiusUnits);
    if (game.zoneOptions) displayHidingZonesOptions.set(game.zoneOptions);
    if (game.useCustomStations !== undefined) {
        useCustomStations.set(game.useCustomStations);
    }
    if (game.customStations) customStations.set(game.customStations);
    if (game.includeDefaultStations !== undefined) {
        includeDefaultStations.set(game.includeDefaultStations);
    }
    permanentOverlay.set(
        (game.permanentOverlay ?? null) as FeatureCollection | null,
    );
};

/**
 * Load a game from its JSON text (link, file, URL or clipboard). The whole
 * game is validated before anything changes, so a broken or tampered game
 * leaves the current one untouched. Shows a toast and returns whether it worked.
 */
export const loadHidingZone = (json: string): boolean => {
    let game: GameFile;
    try {
        game = parseGameFile(json);
    } catch (e) {
        toast.error(`Invalid hiding zone settings: ${describeError(e)}`);
        return false;
    }
    applyGame(game);
    toast.success("Hiding zone loaded successfully", {
        autoClose: 2000,
    });
    return true;
};

export const saveToFile = () => {
    try {
        const data = JSON.stringify(hidingZone.get(), null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        const timestamp = new Date()
            .toISOString()
            .replace(/[:.]/g, "-")
            .slice(0, 19);
        a.download = `jetlag-hiding-zone-${timestamp}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Hiding zone saved to file", {
            autoClose: 2000,
        });
    } catch (e) {
        console.error("Failed to save file:", e);
        toast.error(`Failed to save file: ${e}`);
    }
};

/** Remove the game parameters from the address bar (after a successful load) */
const clearUrlParams = () =>
    window.history.replaceState({}, "", window.location.pathname);

/**
 * Load a game shared by link: legacy base64 (?hz=), compressed (?hzc=),
 * Pastebin (?pb=) or any URL with game JSON (?url=). The parameter is only
 * removed when the game loaded, so a failed link can be retried.
 */
export const loadGameFromUrlParams = async () => {
    const params = new URL(window.location.toString()).searchParams;
    const legacy = params.get(HIDING_ZONE_URL_PARAM);
    const compressed = params.get(HIDING_ZONE_COMPRESSED_URL_PARAM);
    const pastebinId = params.get(PASTEBIN_URL_PARAM);
    const fetchUrl = params.get(FETCH_URL_PARAM);

    try {
        if (legacy !== null) {
            if (loadHidingZone(atob(legacy))) clearUrlParams();
        } else if (compressed !== null) {
            if (loadHidingZone(await decompress(compressed))) clearUrlParams();
        } else if (pastebinId !== null) {
            if (!/^[A-Za-z0-9]{1,16}$/.test(pastebinId)) {
                throw new Error(`Invalid data from Pastebin: ${pastebinId}`);
            }
            if (loadHidingZone(await fetchFromPastebin(pastebinId))) {
                clearUrlParams();
                toast.success("Successfully loaded data from Pastebin link!");
            }
        } else if (fetchUrl !== null) {
            let data: string;
            try {
                const response = await fetch(fetchUrl);
                if (!response.ok) {
                    throw new Error(
                        `${response.status} ${response.statusText}`,
                    );
                }
                data = await readResponseText(response);
            } catch (error) {
                toast.error(
                    `Failed to load from ${fetchUrl}: ${describeError(error)}`,
                );
                return;
            }
            if (loadHidingZone(data)) {
                clearUrlParams();
                toast.success(`Successfully loaded data from ${fetchUrl}`);
            }
        }
    } catch (error) {
        toast.error(`Invalid hiding zone settings: ${describeError(error)}`);
    }
};

export const loadFromFile = (file: File) => {
    if (file.size > MAX_GAME_TEXT_LENGTH) {
        toast.error("The game data is too large (over 20 MB).");
        return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
            loadHidingZone(result);
        } else {
            toast.error("Failed to read file");
        }
    };
    reader.onerror = () => {
        toast.error("Failed to read file");
    };
    reader.readAsText(file);
};

export const shareHidingZone = async () => {
    const hidingZoneString = JSON.stringify(hidingZone.get());
    let compressedData;
    try {
        compressedData = await compress(hidingZoneString);
    } catch (error) {
        console.error("Compression failed:", error);
        toast.error("Failed to prepare data for sharing");
        return;
    }

    const baseUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
    let shareUrl = `${baseUrl}?${HIDING_ZONE_COMPRESSED_URL_PARAM}=${compressedData}`;

    if (alwaysUsePastebin.get() || shareUrl.length > 2000) {
        if (pastebinApiKey.get()) {
            try {
                toast.info("Data is being shared via Pastebin...");
                const pastebinUrl = await uploadToPastebin(
                    pastebinApiKey.get(),
                    hidingZoneString,
                );
                const pasteId = pastebinUrl.substring(
                    pastebinUrl.lastIndexOf("/") + 1,
                );
                shareUrl = `${baseUrl}?${PASTEBIN_URL_PARAM}=${pasteId}`;
                toast.success(
                    "Successfully uploaded to Pastebin! URL is ready to be shared.",
                );
            } catch (error) {
                console.error("Pastebin upload failed:", error);
                toast.warning(
                    "Pastebin upload failed, falling back to file download.",
                );
                saveToFile();
                return;
            }
        } else {
            toast.info("Data is too large for a URL — saving to file instead.");
            saveToFile();
            return;
        }
    }

    // Show platform native share sheet if possible
    await shareOrFallback(shareUrl).then((result) => {
        console.log(`result ${result}`);
        if (result === false) {
            return toast.error(
                `Clipboard not supported. Try manually copying/pasting: ${shareUrl}`,
                { className: "p-0 w-[1000px]" },
            );
        }

        if (result === "clipboard") {
            toast.success("Hiding zone URL copied to clipboard", {
                autoClose: 2000,
            });
        }
    });
};
