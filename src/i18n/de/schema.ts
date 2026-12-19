import type { Messages } from "@/i18n/en";

/** Keyed by the English `.describe()` strings in `src/maps/schema.ts`. */
const schema: Messages["schema"] = {
    "Hiding Zone Mode": "Versteckzonen-Modus",

    // Radius sizes (tentacles)
    "1 Mile (Typically)": "1 Meile (üblich)",
    "15 Miles (Typically)": "15 Meilen (üblich)",

    // Tentacle locations
    "Custom Locations": "Eigene Orte",
    Aquariums: "Aquarien",
    Hospitals: "Krankenhäuser",
    Libraries: "Bibliotheken",
    "Movie Theaters": "Kinos",
    Museums: "Museen",
    "Theme Parks": "Freizeitparks",
    Zoos: "Zoos",

    // Matching
    "Admin Border Question": "Verwaltungsgrenze",
    "Custom Points Question": "Eigene Punkte",
    "Custom Zone Question": "Eigene Zone",
    "Zone Question": "Zone",
    "Zone Starts With Same Letter Question":
        "Zone beginnt mit demselben Buchstaben",
    "Commercial Airport In Zone Question": "Verkehrsflughafen in der Zone",
    "Major City (1,000,000+ people) In Zone Question":
        "Großstadt (1.000.000+ Einwohner) in der Zone",
    "Station On Same Train Line Question": "Station an derselben Bahnlinie",
    "Station Has Same Length Question": "Stationsname gleich lang",
    "Station Starts With Same Letter Question":
        "Stationsname beginnt mit demselben Buchstaben",

    // Measuring
    "Custom Measuring Question": "Eigene Messung",
    "Coastline Question": "Küste",
    "Major City (1,000,000+ people) Question":
        "Großstadt (1.000.000+ Einwohner)",
    "High-Speed Rail Question": "Hochgeschwindigkeitsstrecke",
    "Train Station Question": "Bahnhof",
    "7-Eleven Question": "7-Eleven",
    "McDonald's Question": "McDonald's",

    // Places (matching, measuring)
    "Aquarium Question": "Aquarium",
    "Aquarium Question (Small+Medium Games)":
        "Aquarium (kleine+mittlere Spiele)",
    "Cinema Question": "Kino",
    "Cinema Question (Small+Medium Games)": "Kino (kleine+mittlere Spiele)",
    "Foreign Consulate Question": "Ausländisches Konsulat",
    "Foreign Consulate Question (Small+Medium Games)":
        "Ausländisches Konsulat (kleine+mittlere Spiele)",
    "Golf Course Question": "Golfplatz",
    "Golf Course Question (Small+Medium Games)":
        "Golfplatz (kleine+mittlere Spiele)",
    "Hospital Question": "Krankenhaus",
    "Hospital Question (Small+Medium Games)":
        "Krankenhaus (kleine+mittlere Spiele)",
    "Library Question": "Bibliothek",
    "Library Question (Small+Medium Games)":
        "Bibliothek (kleine+mittlere Spiele)",
    "Mountain Question": "Berg",
    "Mountain Question (Small+Medium Games)": "Berg (kleine+mittlere Spiele)",
    "Museum Question": "Museum",
    "Museum Question (Small+Medium Games)": "Museum (kleine+mittlere Spiele)",
    "Park Question": "Park",
    "Park Question (Small+Medium Games)": "Park (kleine+mittlere Spiele)",
    "Theme Park Question": "Freizeitpark",
    "Theme Park Question (Small+Medium Games)":
        "Freizeitpark (kleine+mittlere Spiele)",
    "Zoo Question": "Zoo",
    "Zoo Question (Small+Medium Games)": "Zoo (kleine+mittlere Spiele)",
};

export default schema;
