import type { Messages } from "@/i18n/en";

const questions: Messages["questions"] = {
    sidebar: {
        title: "Fragen",
        addQuestion: "Frage hinzufügen",
        starOnGithub: "Gib uns einen Stern auf GitHub! Kostet nichts :)",
    },
    addDialog: {
        title: "Frage hinzufügen",
        description: "Wähle aus, welche Art von Frage du hinzufügen möchtest.",
        addRadius: "Radius hinzufügen",
        addThermometer: "Thermometer hinzufügen",
        addTentacles: "Tentakel hinzufügen",
        addMatching: "Abgleich hinzufügen",
        addMeasuring: "Messung hinzufügen",
        pasteQuestion: "Frage einfügen",
        clipboardUnsupported:
            "Dein Browser unterstützt die Zwischenablage-API nicht",
        readingClipboard: "Zwischenablage wird gelesen …",
        pastedQuestion: "Frage aus der Zwischenablage hinzugefügt!",
        noValidQuestion: "Keine gültige Frage in der Zwischenablage gefunden",
    },
    card: {
        shareTitle: "Teile diese Frage!",
        shareDescription:
            "Unten findest du das JSON dieser Frage. Schick es einem anderen Spieler, damit er es kopieren kann. Danach kann er unten in der Seitenleiste \u201eFragen\u201c auf \u201eFrage einfügen\u201c klicken.",
        copyToClipboard: "In Zwischenablage kopieren",
        copied: "Kopiert!",
        copyFailed: "Kopieren fehlgeschlagen",
        deleteTitle: "Bist du dir ganz sicher?",
        deleteDescription:
            "Das kann nicht rückgängig gemacht werden. Die Frage wird dauerhaft gelöscht.",
        deleteAll: "Alle Fragen löschen",
        deleteQuestion: "Frage löschen",
    },
    titles: {
        radius: "Radius",
        thermometer: "Thermometer",
        tentacles: "Tentakel",
        matching: "Abgleich",
        measuring: "Messung",
    },
    result: "Ergebnis",
    enableDrawingSuffix:
        "und nutze die Schaltflächen unten links auf der Karte.",
    onlyOnHidingZoneClick:
        "Diese Frage wirkt sich erst auf die Karte aus, wenn du in der Versteckzonen-Seitenleiste auf eine Versteckzone klickst.",
    osmZone: {
        trigger: "OSM-Zone",
        level: (level: number) =>
            level === 2
                ? "OSM-Zone 2 (Land)"
                : level === 3
                  ? "OSM-Zone 3 (Region in Japan)"
                  : level === 4
                    ? "OSM-Zone 4 (Präfektur in Japan)"
                    : `OSM-Zone ${level}`,
    },
    radius: {
        outside: "Außerhalb",
        inside: "Innerhalb",
    },
    thermometer: {
        start: "Start",
        end: "Ziel",
        distance: "Entfernung:",
        unitMeters: "Meter",
        unitKilometers: "km",
        unitMiles: "Meilen",
        colder: "Kälter",
        warmer: "Wärmer",
    },
    tentacles: {
        locationType: "Ortstyp",
        location: "Ort",
        notWithin: "Nicht innerhalb",
        modifyLocations: "Um die Tentakel-Orte zu bearbeiten, aktiviere dies:",
    },
    matching: {
        type: "Abgleichstyp",
        letterZoneWarning:
            "Achtung: Die Zonendaten wurden um \u00b1100 Meter (360 Fuß) vereinfacht, damit der Browser nicht abstürzt.",
        trainLineWarning:
            "Achtung: Die Bahnliniendaten stammen aus OpenStreetMap und enthalten eventuell weniger Bahnhöfe als erwartet. Wenn du dieses Tool nutzt, stelle sicher, dass die anderen Spieler es auch nutzen.",
        modifyCustom: (isZone: boolean) =>
            `Um die Abgleichs${isZone ? "zonen" : "punkte"} zu bearbeiten, aktiviere dies:`,
        drawZone: "Bitte zeichne die Zone auf der Karte ein.",
        drawPoints: "Bitte zeichne die Punkte auf der Karte ein.",
        shorter: "Kürzer",
        same: "Gleich",
        longer: "Länger",
        different: "Unterschiedlich",
    },
    measuring: {
        type: "Messungstyp",
        eliminatesZonesWarning:
            "Diese Frage schließt Versteckzonen aus, die die Kriterien nicht erfüllen. Wenn du auf eine Zone klickst, werden die Teile der Zone ausgeschlossen, die die Kriterien nicht erfüllen.",
        modifyCustom: "Um die Messungsfrage zu bearbeiten, aktiviere dies:",
        hiderFurther: "Verstecker weiter weg",
        hiderCloser: "Verstecker näher",
        noZoneFound: "Keine Zone gefunden",
        zone: "Zone",
    },
};

export default questions;
