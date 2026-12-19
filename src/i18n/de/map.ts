import type { Messages } from "@/i18n/en";

const map: Messages["map"] = {
    clipboard: {
        unsupported:
            "Die Zwischenablage wird von deinem Browser nicht unterstützt",
        writing: "Wird in die Zwischenablage kopiert …",
        copied: "Koordinaten kopiert!",
        copyError: "Beim Kopieren ist ein Fehler aufgetreten",
        reading: "Zwischenablage wird gelesen",
        coordinatesSet: "Koordinaten aus der Zwischenablage übernommen",
        noValidCoordinates:
            "Keine gültigen Koordinaten in der Zwischenablage gefunden",
        noCoordinatesInContent:
            "In der Zwischenablage wurden keine Koordinaten gefunden",
    },
    map: {
        contextMenu: {
            addRadius: "Radius hinzufügen",
            addThermometer: "Thermometer hinzufügen",
            addTentacles: "Tentakel hinzufügen",
            addMatching: "Abgleich hinzufügen",
            addMeasuring: "Messung hinzufügen",
            excludeCountry: "Land ausschließen",
            copyCoordinates: "Koordinaten kopieren",
        },
        toasts: {
            boundaryFailed:
                "Die Grenze des Spielgebiets konnte nicht geladen werden, deshalb wurden keine Fragen angewendet. Prüfe die Verbindung und lade die Seite neu.",
            noSolutions: "Keine Lösungen gefunden / Fehler aufgetreten",
            locationUnavailable: "Dein Standort ist nicht verfügbar.",
            overlayFailed: (error: string) =>
                `GeoJSON-Overlay konnte nicht angezeigt werden: ${error}`,
        },
        attribution: {
            osmContributors:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende',
            poweredBy: "Mit Esri und Turf.js",
        },
    },
    polygonDraw: {
        drawHidingZone: "Zeichne die Versteckzone!",
        drawMatchingZones: "Zeichne die Abgleichszone(n)!",
        drawMeasuringZones: "Zeichne die Messzone(n)!",
        drawLocal: {
            draw: {
                toolbar: {
                    actions: {
                        title: "Zeichnen abbrechen",
                        text: "Abbrechen",
                    },
                    finish: {
                        title: "Zeichnen beenden",
                        text: "Fertig",
                    },
                    undo: {
                        title: "Zuletzt gezeichneten Punkt löschen",
                        text: "Letzten Punkt löschen",
                    },
                    buttons: {
                        polyline: "Linie zeichnen",
                        polygon: "Polygon zeichnen",
                        rectangle: "Rechteck zeichnen",
                        circle: "Kreis zeichnen",
                        marker: "Markierung setzen",
                        circlemarker: "Kreismarkierung setzen",
                    },
                },
                handlers: {
                    circle: {
                        tooltip: {
                            start: "Klicke und ziehe, um einen Kreis zu zeichnen.",
                        },
                        radius: "Radius",
                    },
                    circlemarker: {
                        tooltip: {
                            start: "Klicke auf die Karte, um eine Kreismarkierung zu setzen.",
                        },
                    },
                    marker: {
                        tooltip: {
                            start: "Klicke auf die Karte, um eine Markierung zu setzen.",
                        },
                    },
                    polygon: {
                        tooltip: {
                            start: "Klicke, um mit dem Zeichnen der Form zu beginnen.",
                            cont: "Klicke, um die Form weiterzuzeichnen.",
                            end: "Klicke auf den ersten Punkt, um die Form zu schließen.",
                        },
                    },
                    polyline: {
                        error: "<strong>Fehler:</strong> Die Kanten dürfen sich nicht kreuzen!",
                        tooltip: {
                            start: "Klicke, um mit dem Zeichnen der Linie zu beginnen.",
                            cont: "Klicke, um die Linie weiterzuzeichnen.",
                            end: "Klicke auf den letzten Punkt, um die Linie zu beenden.",
                        },
                    },
                    rectangle: {
                        tooltip: {
                            start: "Klicke und ziehe, um ein Rechteck zu zeichnen.",
                        },
                    },
                    simpleshape: {
                        tooltip: {
                            end: "Lass die Maustaste los, um das Zeichnen zu beenden.",
                        },
                    },
                },
            },
            edit: {
                toolbar: {
                    actions: {
                        save: {
                            title: "Änderungen speichern",
                            text: "Speichern",
                        },
                        cancel: {
                            title: "Bearbeiten abbrechen, alle Änderungen verwerfen",
                            text: "Abbrechen",
                        },
                        clearAll: {
                            title: "Alle Ebenen löschen",
                            text: "Alle löschen",
                        },
                    },
                    buttons: {
                        edit: "Ebenen bearbeiten",
                        editDisabled: "Keine Ebenen zum Bearbeiten",
                        remove: "Ebenen löschen",
                        removeDisabled: "Keine Ebenen zum Löschen",
                    },
                },
                handlers: {
                    edit: {
                        tooltip: {
                            text: "Ziehe Griffe oder Markierungen, um Formen zu bearbeiten.",
                            subtext:
                                "Klicke auf „Abbrechen“, um die Änderungen rückgängig zu machen.",
                        },
                    },
                    remove: {
                        tooltip: {
                            text: "Klicke auf eine Form, um sie zu entfernen.",
                        },
                    },
                },
            },
        },
    },
    draggableMarkers: {
        hiderLocation: "Versteckerstandort",
        start: "Start",
        end: "Ziel",
        disable: "Deaktivieren",
    },
    latLngPicker: {
        searchPlace: "Ort suchen …",
        loading: "Wird geladen …",
        errorLoadingPlaces: "Fehler beim Laden der Orte.",
        noLocationsFound: "Keine Orte gefunden.",
        latitude: "Breitengrad",
        longitude: "Längengrad",
        north: "N",
        south: "S",
        east: "O",
        west: "W",
        googlePlusCode: "Google Plus Code",
        googlePlusCodePlaceholder: "z. B. Q9CM+3P Narita, Chiba, Japan",
        import: "Importieren",
        invalidPlusCode: "Ungültiger Google Plus Code",
        shortCodeUnresolved:
            "Der Ort für den kurzen Code konnte nicht ermittelt werden",
        location: "Standort",
        editCoordinates: "Koordinaten bearbeiten",
        updateTitle: (label: string) => `${label} aktualisieren`,
        done: "Fertig",
        geolocationUnsupported: "Standortbestimmung wird nicht unterstützt",
        fetchingLocation: "Standort wird ermittelt",
        locationFetched: "Standort ermittelt",
        locationFetchFailed: "Standort konnte nicht ermittelt werden",
        setToCurrentLocation: "Auf aktuellen Standort setzen",
        pasteCoordinates: "Koordinaten aus der Zwischenablage einfügen",
        copyCoordinates: "Koordinaten in die Zwischenablage kopieren",
    },
    placePicker: {
        polygonSelected: "Polygon ausgewählt",
        hidingBounds: "Spielgebiet",
        includedLocation: "Eingeschlossener Ort",
        excludedLocation: "Ausgeschlossener Ort",
        addAnotherLocation:
            "Bitte füge zuerst im Hinzufügen-Modus einen weiteren Ort hinzu.",
        searchPlace: "Ort suchen …",
        loading: "Wird geladen …",
        photonDown:
            "ist nicht erreichbar. Zeichne stattdessen unten links auf der Karte ein Polygon.",
        noLocationsFound: "Keine Orte gefunden.",
        clearQuestionsAndCache: "Fragen & Cache leeren",
        reusePresetLocations: "Vorlagen-Orte wiederverwenden",
    },
    ui: {
        toggleSidebar: "Seitenleiste ein-/ausblenden",
        multiSelect: {
            placeholder: "Optionen wählen",
            more: (count: number) => `+ ${count} weitere`,
            search: "Suchen …",
            noResults: "Keine Ergebnisse gefunden.",
            selectAll: "(Alle auswählen)",
            clear: "Leeren",
            close: "Schließen",
        },
    },
};

export default map;
