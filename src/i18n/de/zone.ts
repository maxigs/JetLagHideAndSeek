import type { Messages } from "@/i18n/en";

const zone: Messages["zone"] = {
    zoneSidebar: {
        title: "Versteckzone",
        displayHidingZones: "Versteckzonen anzeigen?",
        performanceWarning:
            "Achtung: Diese Funktion kann dein Gerät stark verlangsamen.",
        useCustomStationList: "Eigene Stationsliste verwenden?",
        mergeDuplicatedStations: "Doppelte Stationen zusammenführen?",
        importFromUrlLabel:
            "Stationen per URL importieren (CSV, GeoJSON, KML). Es muss ein direkter Link zur Rohdatei sein.",
        importButton: "Importieren",
        includeDefaultStations:
            "Standardstationen zusätzlich zur eigenen Liste verwenden?",
        customStationsImported: (count: number) =>
            `${count} eigene Station${count === 1 ? "" : "en"} importiert`,
        clearImported: "Importierte entfernen",
        selectAllowedPlaces: "Erlaubte Orte wählen",
        placeTypes: {
            railwayStations: "Bahnhöfe",
            railwayHalts: "Haltepunkte",
            railwayStops: "Bahnhaltestellen",
            tramStops: "Straßenbahnhaltestellen",
            busStops: "Bushaltestellen",
            ferryTerminals: "Fährterminals",
            ferryPlatforms: "Fähranleger (ÖPNV)",
            funicularStations: "Standseilbahnstationen",
            aerialwayStations: "Seilbahnstationen",
            railwayStationsExcludingSubways: "Bahnhöfe ohne U-Bahn",
            subwayStations: "U-Bahn-Stationen",
            lightRailStations: "Stadtbahnstationen",
            lightRailHalts: "Stadtbahnhaltepunkte",
        },
        hidingZoneRadius: "Radius der Versteckzone",
        noDisplay: "Keine Anzeige",
        allStations: "Alle Stationen",
        allZones: "Alle Zonen",
        noOverlap: "Ohne Überlappung",
        current: "Aktuell:",
        clearDisabled: "Deaktivierte zurücksetzen",
        disableAll: "Alle deaktivieren",
        searchPlaceholder: "Versteckzone suchen …",
        noHidingZonesFound: "Keine Versteckzonen gefunden.",
        view: "Ansehen",
        noNameFound: "Kein Name gefunden",
        toasts: {
            selectPlaceType: "Mindestens ein Ortstyp muss ausgewählt sein",
            findingStations:
                "Stationen werden gesucht. Das kann eine Weile dauern. Drücke währenddessen keine Knöpfe. Keine Sorge, das Ergebnis wird zwischengespeichert.",
            sameTrainLineCustomOnly:
                "„Gleiche Bahnlinie“ wird mit reinen eigenen Stationslisten nicht unterstützt; dieser Filter wird übersprungen.",
            noOsmId:
                "Die nächste Station hat keine OSM-ID; der Filter „gleiche Bahnlinie“ wird übersprungen.",
            noTrainLineFound: (station: string | undefined) =>
                `Keine Bahnlinie für ${station} gefunden`,
            noEnglishName: "Kein englischer Name gefunden",
            initializationError:
                "Beim Initialisieren der Versteckzonen ist ein Fehler aufgetreten",
            selectionError:
                "Beim Auswählen der Versteckzone ist ein Fehler aufgetreten",
            invalidHidingZone: "Ungültige Versteckzone ausgewählt",
            noStationsInUrl:
                "Unter der angegebenen URL wurden keine Stationen gefunden",
            importedStations: (count: number) =>
                `${count} Station${count === 1 ? "" : "en"} importiert`,
            importFromUrlFailed: (message: string) =>
                `Import von URL fehlgeschlagen: ${message}`,
            noStationsInFiles:
                "In den hochgeladenen Dateien wurden keine Stationen gefunden",
            importFilesFailed: (message: string) =>
                `Import der Dateien fehlgeschlagen: ${message}`,
            findingMatchingLocations:
                "Passende Orte für die Versteckzone werden gesucht …",
            hiderCannotBeHere:
                "Der Verstecker kann nicht in dieser Versteckzone sein. Sie wurde in der Seitenleiste nicht ausgeschlossen, weil sich das erst aus mehreren Kriterien zusammen ergibt.",
        },
    },
};

export default zone;
