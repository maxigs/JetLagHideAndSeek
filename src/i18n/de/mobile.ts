import type { Messages } from "@/i18n/en";

const mobile: Messages["mobile"] = {
    tabs: {
        map: "Karte",
        questions: "Fragen",
        stations: "Stationen",
        room: "Raum",
        label: "Hauptbereiche",
    },
    ask: "Frage stellen",
    openOptions: "Optionen",
    sheet: {
        expand: "Bereich vergrößern",
        collapse: "Bereich verkleinern",
        close: "Bereich schließen",
    },
    menu: {
        title: "Fragenmenü",
        back: "Zurück zur Karte",
        intro: "Tippe auf eine Kachel. Die Frage startet an deinem Standort, danach kannst du sie auf der Karte anpassen.",
        subs: {
            radius: "Wähle eine Entfernung",
            thermometer: "So weit fahren",
            matching: "Gleich wie bei mir?",
            measuring: "Näher oder weiter weg?",
            tentacles: "Was ist am nächsten?",
        },
        needsHidingZones:
            "Stationsfragen brauchen Versteckzonen: Schalte sie im Tab „Stationen“ ein.",
        locating: "Standort wird ermittelt …",
        locationFallback:
            "Dein Standort war nicht verfügbar, daher startet die Frage in der Kartenmitte.",
        noMap: "Die Karte ist noch nicht bereit. Versuch es gleich noch einmal.",
    },
    tiles: {
        custom: "Eigene",
        airport: "Flughafen",
        bigCity: "Großstadt",
        zone: "Zone",
        zoneLetter: "Zonen-Buchstabe",
        trainLine: "Bahnlinie",
        nameLength: "Namenslänge",
        firstLetter: "Anfangs­buchstabe",
        park: "Park",
        museum: "Museum",
        zoo: "Zoo",
        aquarium: "Aquarium",
        themePark: "Freizeitpark",
        hospital: "Krankenhaus",
        cinema: "Kino",
        library: "Bibliothek",
        mountain: "Berg",
        golfCourse: "Golfplatz",
        consulate: "Konsulat",
        customZone: "Eigene Zone",
        customPoints: "Eigene Punkte",
        coastline: "Küste",
        highSpeedRail: "Schnellfahr­strecke",
        border: "Grenze",
        station: "Bahnhof",
        mcdonalds: "McDonald's",
        sevenEleven: "7-Eleven",
    },
    room: {
        title: "Raum",
        roomsTitle: "Spielräume",
        roomsText:
            "Bald kannst du hier einen Raum eröffnen, dem andere mit einem Code beitreten. Bis dahin teilst du das Spiel als Link oder Datei.",
        shareTitle: "Dieses Spiel teilen",
        shareText:
            "Sendet das Spielgebiet und alle Fragen. Wer es öffnet, bekommt eine Kopie.",
    },
};

export default mobile;
