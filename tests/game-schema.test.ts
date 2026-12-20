import { describe, expect, test } from "vitest";

import {
    hasUnsafeKeys,
    MAX_GAME_TEXT_LENGTH,
    parseGameFile,
} from "@/lib/game-schema";
import { readStreamText } from "@/lib/utils";
import { parseCustomStationsFromText } from "@/maps/api/importers";

const place = {
    type: "Feature",
    geometry: { type: "Point", coordinates: [40.71, -74.0] },
    properties: {
        osm_type: "R",
        osm_id: 175905,
        osm_key: "place",
        osm_value: "city",
        type: "city",
        name: "New York",
        countrycode: "US",
        extent: [40.9, -74.2, 40.4, -73.7],
    },
};

const placeGame = (extra: Record<string, unknown> = {}) => ({
    ...place,
    properties: {
        ...place.properties,
        isHidingZone: true,
        questions: [{ id: "radius", data: { lat: 40.7, lng: -74 } }],
    },
    disabledStations: ["node/1"],
    hidingRadius: 0.5,
    hidingRadiusUnits: "miles",
    alternateLocations: [],
    zoneOptions: ["[railway=station]", "[railway=station][subway!=yes]"],
    useCustomStations: false,
    customStations: [{ id: "a", name: "Main St", lat: 40.7, lng: -74 }],
    includeDefaultStations: false,
    presets: [],
    permanentOverlay: null,
    ...extra,
});

const parse = (game: unknown) => parseGameFile(JSON.stringify(game));

describe("parseGameFile", () => {
    test("accepts a game with a place as play area and fills defaults", () => {
        const game = parse(placeGame());
        expect(game.type).toBe("Feature");
        if (game.type !== "Feature") return;
        expect(game.properties.questions[0].id).toBe("radius");
        expect(game.properties.questions[0].data).toHaveProperty("radius");
    });

    test("accepts a game with drawn polygons as play area", () => {
        const game = parse({
            type: "FeatureCollection",
            features: [
                {
                    type: "Feature",
                    properties: {},
                    geometry: {
                        type: "Polygon",
                        coordinates: [
                            [
                                [0, 0],
                                [1, 0],
                                [1, 1],
                                [0, 0],
                            ],
                        ],
                    },
                },
            ],
            questions: [],
            hidingRadius: 1,
        });
        expect(game.type).toBe("FeatureCollection");
    });

    test("rejects Overpass filters that are not plain tag filters", () => {
        expect(() =>
            parse(placeGame({ zoneOptions: ['[name="x"];out;node(1)'] })),
        ).toThrow();
    });

    test("rejects stations without numeric coordinates", () => {
        expect(() =>
            parse(
                placeGame({
                    customStations: [{ id: "a", lat: "40", lng: -74 }],
                }),
            ),
        ).toThrow();
    });

    test("rejects presets with prototype keys", () => {
        const game = JSON.stringify(
            placeGame({ presets: [{ data: { type: "zoo" } }] }),
        ).replace('"type":"zoo"', '"__proto__":{"x":1}');
        expect(() => parseGameFile(game)).toThrow();
    });

    test("rejects oversized input before parsing it", () => {
        expect(() =>
            parseGameFile(" ".repeat(MAX_GAME_TEXT_LENGTH + 1)),
        ).toThrow(/too large/);
    });
});

describe("hasUnsafeKeys", () => {
    test("finds nested prototype keys", () => {
        expect(hasUnsafeKeys(JSON.parse('{"a":{"__proto__":{}}}'))).toBe(true);
        expect(hasUnsafeKeys({ a: { b: 1 } })).toBe(false);
    });
});

describe("readStreamText", () => {
    test("stops after the byte limit", async () => {
        const stream = new Blob(["x".repeat(1000)]).stream();
        await expect(readStreamText(stream, 100)).rejects.toThrow(/too large/);
    });

    test("reads text under the limit", async () => {
        const stream = new Blob(["hello"]).stream();
        await expect(readStreamText(stream, 100)).resolves.toBe("hello");
    });
});

describe("parseCustomStationsFromText (KML)", () => {
    test("handles large broken KML quickly", () => {
        const kml = `<kml><Placemark><Point><coordinates>${"1,2 ".repeat(
            100_000,
        )}`;
        const start = performance.now();
        expect(parseCustomStationsFromText(kml, "kml")).toEqual([]);
        expect(performance.now() - start).toBeLessThan(500);
    });
});
