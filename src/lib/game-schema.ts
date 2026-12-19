/**
 * Schema for a whole game ("hiding zone") as shared by link, file or import.
 * Everything that is loaded from outside goes through here before it is put
 * into state and localStorage (see lib/game-file.ts).
 */
import { z } from "zod";

import { getMessages } from "@/i18n";
import { questionsSchema, unitsSchema } from "@/maps/schema";

/** Upper bound for a game's JSON text (links, files, fetched URLs) */
export const MAX_GAME_TEXT_LENGTH = 20_000_000;

const text = z.string().max(1000);

/** Keys that would change an object's prototype when copied */
const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
export const hasUnsafeKeys = (value: unknown): boolean =>
    typeof value === "object" &&
    value !== null &&
    Object.keys(value).some(
        (key) => UNSAFE_KEYS.has(key) || hasUnsafeKeys((value as any)[key]),
    );

/** Nested arrays of finite numbers (GeoJSON coordinates) */
const isCoordinates = (value: unknown, depth = 0): boolean =>
    depth <= 5 &&
    Array.isArray(value) &&
    value.every((item) =>
        typeof item === "number"
            ? Number.isFinite(item)
            : isCoordinates(item, depth + 1),
    );

const primitive = z.union([text, z.number(), z.boolean(), z.null()]);
const featureProperties = z.record(z.string(), primitive).nullable();

const position = z.array(z.number().finite()).min(2).max(3);
const polygonCoordinates = z.array(z.array(position));

const polygonFeature = z.object({
    type: z.literal("Feature"),
    properties: featureProperties.optional(),
    geometry: z.discriminatedUnion("type", [
        z.object({
            type: z.literal("Polygon"),
            coordinates: polygonCoordinates,
        }),
        z.object({
            type: z.literal("MultiPolygon"),
            coordinates: z.array(polygonCoordinates),
        }),
    ]),
});

const anyGeometry = z.object({
    type: z.enum([
        "Point",
        "MultiPoint",
        "LineString",
        "MultiLineString",
        "Polygon",
        "MultiPolygon",
    ]),
    coordinates: z.unknown().refine((value) => isCoordinates(value), {
        message: "Invalid coordinates",
    }),
});

const anyFeatureCollection = z.object({
    type: z.literal("FeatureCollection"),
    features: z.array(
        z.object({
            type: z.literal("Feature"),
            properties: featureProperties.optional(),
            geometry: anyGeometry,
        }),
    ),
});

/** A place from the place picker (Photon / OpenStreetMap) */
const osmProperties = z
    .object({
        osm_type: z.enum(["W", "R", "N"]),
        osm_id: z.number().int().positive(),
        name: text,
        extent: z.array(z.number().finite()).length(4).optional(),
    })
    .catchall(primitive);

export const osmLocationSchema = z.object({
    type: z.literal("Feature"),
    geometry: z.object({
        type: z.literal("Point"),
        coordinates: z.tuple([z.number().finite(), z.number().finite()]),
    }),
    properties: osmProperties,
});

const customStation = z.object({
    id: text,
    name: text.optional(),
    lat: z.number().finite(),
    lng: z.number().finite(),
});

export const presetSchema = z.object({
    id: text.optional(),
    name: text.optional(),
    type: text.optional(),
    data: z
        .record(z.string(), z.unknown())
        .refine((data) => !hasUnsafeKeys(data), {
            message: "Unsafe keys in preset",
        }),
    createdAt: text.optional(),
});

/** One or more OSM tag filters, e.g. "[railway=station][subway!=yes]" */
const zoneOption = z
    .string()
    .max(200)
    .regex(/^(\[[\w:.-]+!?=[\w:.-]+\])+$/);

const sharedFields = {
    disabledStations: z.array(text).optional(),
    hidingRadius: z.number().finite().nonnegative().optional(),
    hidingRadiusUnits: unitsSchema.optional(),
    zoneOptions: z.array(zoneOption).max(50).optional(),
    useCustomStations: z.boolean().optional(),
    customStations: z.array(customStation).optional(),
    includeDefaultStations: z.boolean().optional(),
    presets: z.array(presetSchema).optional(),
    permanentOverlay: anyFeatureCollection.nullable().optional(),
};

/** Play area chosen in the place picker */
const placeGameSchema = osmLocationSchema.extend({
    properties: osmProperties.extend({
        isHidingZone: z.literal(true),
        questions: questionsSchema.default([]),
        presets: z.array(presetSchema).optional(),
    }),
    alternateLocations: z
        .array(
            z.object({
                added: z.boolean(),
                base: z.boolean(),
                location: osmLocationSchema,
            }),
        )
        .optional(),
    ...sharedFields,
});

/** Play area drawn as polygons */
const polygonGameSchema = z.object({
    type: z.literal("FeatureCollection"),
    features: z.array(polygonFeature),
    questions: questionsSchema.default([]),
    ...sharedFields,
});

export const gameFileSchema = z.union([placeGameSchema, polygonGameSchema]);
export type GameFile = z.infer<typeof gameFileSchema>;

/** Parse a game's JSON text; throws with a readable message when invalid */
export const parseGameFile = (json: string): GameFile => {
    if (json.length > MAX_GAME_TEXT_LENGTH) {
        throw new Error(getMessages().options.toasts.dataTooLarge);
    }
    // Reject prototype keys while parsing: zod would turn a "__proto__" key
    // into the prototype of the copied object instead of keeping it as a key
    const data = JSON.parse(json, (key, value) => {
        if (UNSAFE_KEYS.has(key)) throw new Error(`Unsafe key "${key}"`);
        return value;
    });
    return gameFileSchema.parse(data);
};
