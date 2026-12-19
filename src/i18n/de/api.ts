import type { Messages } from "@/i18n/en";

const api: Messages["api"] = {
    locations: {
        singular: {
            aquarium: "Aquarium",
            hospital: "Krankenhaus",
            peak: "Berg",
            museum: "Museum",
            theme_park: "Freizeitpark",
            zoo: "Zoo",
            cinema: "Kino",
            library: "Bibliothek",
            golf_course: "Golfplatz",
            consulate: "Ausländisches Konsulat",
            park: "Park",
        },
        plural: {
            aquarium: "Aquarien",
            hospital: "Krankenhäuser",
            peak: "Berge",
            museum: "Museen",
            theme_park: "Freizeitparks",
            zoo: "Zoos",
            cinema: "Kinos",
            library: "Bibliotheken",
            golf_course: "Golfplätze",
            consulate: "Auslandskonsulate",
            park: "Parks",
        },
    },
    overpass: {
        loadFailed: (reason: string) =>
            `Daten konnten nicht von Overpass geladen werden (${reason}). Versuche es später erneut oder wähle in den Optionen einen anderen Overpass-API-Host.`,
        loadingMapData: "Kartendaten werden geladen …",
        determiningTentacleLocations: "Tentakel-Orte werden ermittelt …",
        determiningMatchingZone: "Abgleichszone wird ermittelt …",
        fetchingCoastline: "Küstenlinien werden geladen …",
        findingTrainLine: "Bahnlinie wird gesucht …",
        findingTrainLines: "Bahnlinien werden gesucht …",
        findingMcDonalds: "McDonald's-Filialen werden gesucht …",
        findingSevenElevens: "7-Eleven-Filialen werden gesucht …",
        findingMatchingLocations: "Passende Orte werden gesucht …",
    },
    questions: {
        findingAirports: "Flughäfen werden gesucht …",
        findingCities: "Städte werden gesucht …",
        findingHighSpeedLines: "Hochgeschwindigkeitsstrecken werden gesucht …",
        findingTrainStations:
            "Bahnhöfe werden gesucht. Das kann eine Weile dauern. Drück währenddessen keine Knöpfe. Keine Sorge, das Ergebnis wird zwischengespeichert.",
        findingPlaces: (places: string) => `${places} werden gesucht …`,
        errorFindingPlaces: (places: string) =>
            `Fehler beim Suchen von ${places}. Aktiviere bitte den Versteckzonen-Modus und wechsle zur Variante dieser Frage für große Spiele.`,
        tooManyPlaces: (places: string, count: number) =>
            `Zu viele ${places} gefunden (${count}). Aktiviere bitte den Versteckzonen-Modus und wechsle zur Variante dieser Frage für große Spiele.`,
        findingZonesSameLetter: (letter: string) =>
            `Zonen mit demselben Anfangsbuchstaben (${letter}) werden gesucht …`,
        noBoundaryForZone: "Für diese Zone wurde keine Grenze gefunden",
        noEnglishName: "Für diese Zone wurde kein englischer Name gefunden",
        noAdminBoundary: "An diesem Ort wurde keine Verwaltungsgrenze gefunden",
    },
    importers: {
        csvParseError: (message: string) =>
            `Fehler beim Lesen der CSV-Datei: ${message}`,
        csvMissingLat:
            "In der CSV-Datei fehlt die Pflichtspalte „lat“ oder „latitude“",
        csvMissingLng:
            "In der CSV-Datei fehlt die Pflichtspalte „lng“, „lon“, „long“ oder „longitude“",
        csvMissingName:
            "In der CSV-Datei fehlt die Pflichtspalte „name“, „title“, „station“ oder „label“",
    },
};

export default api;
