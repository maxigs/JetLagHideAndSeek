import type { Messages } from "@/i18n/en";

const options: Messages["options"] = {
    optionDrawers: {
        saveFile: "Datei speichern",
        saveFileTitle: "Aktuelle Versteckzone als JSON-Datei herunterladen",
        loadFile: "Datei laden",
        loadFileTitle: "Versteckzone aus einer JSON-Datei laden",
        share: "Teilen",
        tutorial: "Tutorial",
        options: "Optionen",
        copyHidingZone: "Versteckzone kopieren",
        pasteHidingZone: "Versteckzone einfügen",
        defaultUnit: "Standardeinheit",
        newCustomQuestionDefaults: "Standard für neue eigene Fragen",
        newCustomDefaultTrigger: "Standard für neue eigene Fragen",
        customInit: {
            ask: "Jedes Mal fragen",
            blank: "Leer beginnen",
            prefill: "Von aktueller kopieren",
        },
        baseMapStyle: "Kartenstil",
        thunderforestApiKey: "Thunderforest-API-Schlüssel",
        thunderforestApiKeyPlaceholder:
            "Gib deinen Thunderforest-API-Schlüssel ein",
        thunderforestHelpBefore:
            "Wird für die Thunderforest-Kartenstile benötigt. Einen Schlüssel erstellst du",
        thunderforestHelpLink: "hier.",
        thunderforestHelpAfter: "Keine Sorge, er ist kostenlos.",
        overpassApiHost: "Overpass-API-Host",
        overpassApiHostTrigger: "Overpass-API-Host",
        overpassHostLabels: {
            "https://overpass-api.de/api/interpreter":
                "overpass-api.de (offiziell; oft langsam)",
            "https://overpass.private.coffee/api/interpreter":
                "private.coffee (inoffiziell; Ausweichserver)",
            "https://maps.mail.ru/osm/tools/overpass/api/interpreter":
                "maps.mail.ru (inoffiziell; schnell, aber manchmal nicht erreichbar)",
        },
        overpassCustomUrl: "Eigene URL",
        overpassCustomFallbackNote:
            "Die anderen Hosts werden als Ausweichlösung genutzt, falls dieser ausfällt.",
        overpassFallbackNote:
            "Die übrigen Hosts werden als Ausweichlösung versucht, falls der ausgewählte ausfällt.",
        permanentMapOverlay: "Dauerhafte Kartenüberlagerung",
        removeOverlay: "Entfernen",
        pasteGeoJSON: "GeoJSON einfügen",
        animateMapMovements: "Kartenbewegungen animieren?",
        enablePlanningMode: "Planungsmodus aktivieren?",
        autoSave: "Automatisch speichern?",
        autoZoom: "Automatisch zoomen?",
        followMe: "Mir folgen (GPS)?",
        defaultToCustomQuestions: "Standardmäßig eigene Fragen?",
        allowGooglePlusCodes: "Google Plus Codes erlauben?",
        hiderMode: "Versteckermodus?",
        hiderLocation: "Standort des Versteckers",
        importedPresetName: "Importierte Vorlage",
    },
    toasts: {
        invalidHidingZone: (error: unknown) =>
            `Ungültige Versteckzonen-Einstellungen: ${error}`,
        urlLoaded: (url: string) => `Daten von ${url} erfolgreich geladen`,
        invalidUrlData: (url: string, error: unknown) =>
            `Ungültige Daten von ${url}: ${error}`,
        urlLoadFailed: (url: string, message: string) =>
            `Laden von ${url} fehlgeschlagen: ${message}`,
        presetsImported: (count: number) =>
            count === 1
                ? "1 Vorlage importiert"
                : `${count} Vorlagen importiert`,
        hidingZoneLoaded: "Versteckzone erfolgreich geladen",
        savedToFile: "Versteckzone als Datei gespeichert",
        saveFileFailed: (error: unknown) =>
            `Datei konnte nicht gespeichert werden: ${error}`,
        pastebinRemoved:
            "Pastebin-Links werden nicht mehr unterstützt. Lass dir einen neuen Link oder die Spieldatei schicken.",
        dataTooLarge: "Die Spieldaten sind zu groß (über 20 MB).",
        readFileFailed: "Datei konnte nicht gelesen werden",
        sharePrepareFailed: "Daten konnten nicht zum Teilen vorbereitet werden",
        tooLargeForUrl:
            "Die Daten sind zu groß für eine URL – sie werden stattdessen als Datei gespeichert.",
        clipboardManualCopy: (url: string) =>
            `Zwischenablage wird nicht unterstützt. Kopiere die URL manuell: ${url}`,
        urlCopied: "URL der Versteckzone in die Zwischenablage kopiert",
        clipboardNotSupported: "Zwischenablage wird nicht unterstützt",
        hidingZoneCopied: "Versteckzone erfolgreich kopiert",
        invalidOverlay: (error: unknown) =>
            `Ungültige GeoJSON-Überlagerung: ${error}`,
    },
    presets: {
        useTrigger: "Vorlagen verwenden",
        dialogTitle: "Eigene Vorlagen",
        saveAsPreset: "Als Vorlage speichern",
        applyFromClipboard: "Aus Zwischenablage anwenden",
        noPresets: "Keine Vorlagen gespeichert.",
        load: "Laden",
        edit: "Bearbeiten",
        share: "Teilen",
        namePrompt: "Name für diese Vorlage",
        renamePrompt: "Neuer Name der Vorlage",
        deleteConfirm: (name: string) => `Vorlage „${name}“ löschen?`,
        saved: (name: string) => `Vorlage „${name}“ gespeichert`,
        loaded: (name: string) => `Vorlage „${name}“ geladen`,
        renamed: (name: string) => `Vorlage in „${name}“ umbenannt`,
        deleted: (name: string) => `Vorlage „${name}“ gelöscht`,
        copied: "Vorlagen-JSON in die Zwischenablage kopiert",
        copyFailed: "Kopieren in die Zwischenablage fehlgeschlagen",
        clipboardEmpty: "Die Zwischenablage ist leer",
        notAPreset:
            "Das JSON in der Zwischenablage ist keine Vorlage (Daten fehlen)",
        invalidPreset: "Diese Vorlage passt nicht zu dieser Frage.",
        applied: (name: string) => `Vorlage „${name}“ angewendet`,
        appliedFromClipboard: "Vorlage aus der Zwischenablage angewendet",
        parseFailed:
            "JSON in der Zwischenablage konnte nicht gelesen oder verarbeitet werden",
    },
    customInitDialog: {
        title: "Neue eigene Frage",
        description:
            "Soll die neue Frage leer beginnen oder den Inhalt der aktuellen Frage übernehmen?",
        remember: "Meine Auswahl merken",
        startBlank: "Leer beginnen",
        copyFromCurrent: "Von aktueller kopieren",
    },
    unitSelect: {
        trigger: "Einheit",
    },
    mapPrint: {
        title: "Drucken",
        currentSize: "Aktuelle Größe",
        a4Landscape: "A4 Querformat",
        a4Portrait: "A4 Hochformat",
    },
};

export default options;
