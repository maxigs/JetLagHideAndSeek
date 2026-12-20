import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { overpassHost } from "@/lib/context";
import { getOverpassData, OverpassLoadError } from "@/maps/api/overpass";

const OK_BODY = JSON.stringify({ elements: [{ type: "node", id: 1 }] });
const XML_ERROR = `<?xml version="1.0" encoding="UTF-8"?><osm><remark>runtime error</remark></osm>`;
const REMARK_ERROR = JSON.stringify({
    elements: [],
    remark: 'runtime error: Query timed out in "query" at line 3 after 26 seconds.',
});

// Minimal in-memory Cache API (one store per cache name)
const stores = new Map<string, Map<string, Response>>();
const fakeCaches = {
    open: async (name: string) => {
        if (!stores.has(name)) stores.set(name, new Map());
        const store = stores.get(name)!;
        return {
            match: async (url: string) => store.get(url)?.clone(),
            put: async (url: string, response: Response) => {
                store.set(url, response.clone());
            },
            delete: async (url: string) => store.delete(url),
            keys: async () => [...store.keys()],
        };
    },
};
const cachedBody = async (url: string) => {
    for (const store of stores.values()) {
        const response = store.get(url);
        if (response) return response.clone().text();
    }
    return undefined;
};

/** Answers by host: a body string (status 200), a status number, or an Error */
const serve = (byHost: Record<string, string | number | Error>) =>
    vi.fn(async (url: string) => {
        const host = new URL(url).host;
        const answer = byHost[host] ?? 503;
        if (answer instanceof Error) throw answer;
        if (typeof answer === "number") {
            return new Response("", { status: answer });
        }
        return new Response(answer, { status: 200 });
    });

const PRIMARY = "overpass-api.de";
const PRIMARY_URL = (q: string) =>
    `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(q)}`;

beforeEach(() => {
    // cache.ts keeps the opened caches: empty them instead of replacing them
    for (const store of stores.values()) store.clear();
    vi.stubGlobal("caches", fakeCaches);
    overpassHost.set("https://overpass-api.de/api/interpreter");
});

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("getOverpassData", () => {
    test("returns the selected host's result and caches it", async () => {
        const fetchMock = serve({ [PRIMARY]: OK_BODY });
        vi.stubGlobal("fetch", fetchMock);

        const data = await getOverpassData("q1");

        expect(data.elements).toHaveLength(1);
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(await cachedBody(PRIMARY_URL("q1"))).toBe(OK_BODY);
    });

    test("an XML error page with status 200 is not used or cached", async () => {
        vi.stubGlobal(
            "fetch",
            serve({ [PRIMARY]: XML_ERROR, "overpass.private.coffee": OK_BODY }),
        );

        const data = await getOverpassData("q2");

        expect(data.elements).toHaveLength(1);
        // The selected host's URL now holds the fallback's valid result
        expect(await cachedBody(PRIMARY_URL("q2"))).toBe(OK_BODY);
    });

    test("a runtime error remark counts as a failure", async () => {
        vi.stubGlobal(
            "fetch",
            serve({ [PRIMARY]: REMARK_ERROR, "maps.mail.ru": OK_BODY }),
        );

        const data = await getOverpassData("q3");

        expect(data.elements).toHaveLength(1);
        expect(await cachedBody(PRIMARY_URL("q3"))).toBe(OK_BODY);
    });

    test("a network error moves on to the next host", async () => {
        vi.stubGlobal(
            "fetch",
            serve({
                [PRIMARY]: new TypeError("Failed to fetch"),
                "overpass.private.coffee": new TypeError("Failed to fetch"),
                "maps.mail.ru": OK_BODY,
            }),
        );

        const data = await getOverpassData("q4");

        expect(data.elements).toHaveLength(1);
    });

    test("throws OverpassLoadError when no host delivers", async () => {
        vi.stubGlobal(
            "fetch",
            serve({
                [PRIMARY]: 429,
                "overpass.private.coffee": XML_ERROR,
                "maps.mail.ru": new TypeError("Failed to fetch"),
            }),
        );

        await expect(getOverpassData("q5")).rejects.toBeInstanceOf(
            OverpassLoadError,
        );
        expect(await cachedBody(PRIMARY_URL("q5"))).toBeUndefined();
    });
});
