const map = {
    /** Shared by the map context menu and the coordinate picker. */
    clipboard: {
        unsupported: "Clipboard API not supported in your browser",
        writing: "Writing to clipboard...",
        copied: "Coordinates copied!",
        copyError: "An error occurred while copying",
        reading: "Reading from clipboard",
        coordinatesSet: "Coordinates set from clipboard",
        noValidCoordinates: "No valid coordinates found in clipboard",
        noCoordinatesInContent:
            "Could not find coordinates in clipboard content",
    },
    map: {
        contextMenu: {
            addRadius: "Add Radius",
            addThermometer: "Add Thermometer",
            addTentacles: "Add Tentacles",
            addMatching: "Add Matching",
            addMeasuring: "Add Measuring",
            excludeCountry: "Exclude Country",
            copyCoordinates: "Copy Coordinates",
        },
        toasts: {
            boundaryFailed:
                "Could not load the boundary of the play area, so no questions were applied. Check your connection and reload the page.",
            noSolutions: "No solutions found / error occurred",
            locationUnavailable: "Unable to access your location.",
            overlayFailed: (error: string) =>
                `Failed to display GeoJSON overlay: ${error}`,
        },
        attribution: {
            osmContributors:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            poweredBy: "Powered by Esri and Turf.js",
        },
    },
    polygonDraw: {
        drawHidingZone: "Draw the hiding zone!",
        drawMatchingZones: "Draw the matching zone(s)!",
        drawMeasuringZones: "Draw the measuring zone(s)!",
        /** Mirrors leaflet-draw's `L.drawLocal`, so switching back restores English. */
        drawLocal: {
            draw: {
                toolbar: {
                    actions: {
                        title: "Cancel drawing",
                        text: "Cancel",
                    },
                    finish: {
                        title: "Finish drawing",
                        text: "Finish",
                    },
                    undo: {
                        title: "Delete last point drawn",
                        text: "Delete last point",
                    },
                    buttons: {
                        polyline: "Draw a polyline",
                        polygon: "Draw a polygon",
                        rectangle: "Draw a rectangle",
                        circle: "Draw a circle",
                        marker: "Draw a marker",
                        circlemarker: "Draw a circlemarker",
                    },
                },
                handlers: {
                    circle: {
                        tooltip: {
                            start: "Click and drag to draw circle.",
                        },
                        radius: "Radius",
                    },
                    circlemarker: {
                        tooltip: {
                            start: "Click map to place circle marker.",
                        },
                    },
                    marker: {
                        tooltip: {
                            start: "Click map to place marker.",
                        },
                    },
                    polygon: {
                        tooltip: {
                            start: "Click to start drawing shape.",
                            cont: "Click to continue drawing shape.",
                            end: "Click first point to close this shape.",
                        },
                    },
                    polyline: {
                        error: "<strong>Error:</strong> shape edges cannot cross!",
                        tooltip: {
                            start: "Click to start drawing line.",
                            cont: "Click to continue drawing line.",
                            end: "Click last point to finish line.",
                        },
                    },
                    rectangle: {
                        tooltip: {
                            start: "Click and drag to draw rectangle.",
                        },
                    },
                    simpleshape: {
                        tooltip: {
                            end: "Release mouse to finish drawing.",
                        },
                    },
                },
            },
            edit: {
                toolbar: {
                    actions: {
                        save: {
                            title: "Save changes",
                            text: "Save",
                        },
                        cancel: {
                            title: "Cancel editing, discards all changes",
                            text: "Cancel",
                        },
                        clearAll: {
                            title: "Clear all layers",
                            text: "Clear All",
                        },
                    },
                    buttons: {
                        edit: "Edit layers",
                        editDisabled: "No layers to edit",
                        remove: "Delete layers",
                        removeDisabled: "No layers to delete",
                    },
                },
                handlers: {
                    edit: {
                        tooltip: {
                            text: "Drag handles or markers to edit features.",
                            subtext: "Click cancel to undo changes.",
                        },
                    },
                    remove: {
                        tooltip: {
                            text: "Click on a feature to remove.",
                        },
                    },
                },
            },
        },
    },
    draggableMarkers: {
        hiderLocation: "Hider Location",
        start: "Start",
        end: "End",
        disable: "Disable",
    },
    latLngPicker: {
        searchPlace: "Search place...",
        loading: "Loading...",
        errorLoadingPlaces: "Error loading places.",
        noLocationsFound: "No locations found.",
        latitude: "Latitude",
        longitude: "Longitude",
        north: "N",
        south: "S",
        east: "E",
        west: "W",
        googlePlusCode: "Google Plus Code",
        googlePlusCodePlaceholder: "i.e., Q9CM+3P Narita, Chiba, Japan",
        import: "Import",
        invalidPlusCode: "Invalid Google Plus code",
        shortCodeUnresolved: "Could not resolve location for short code",
        location: "Location",
        editCoordinates: "Edit coordinates",
        updateTitle: (label: string) => `Update ${label}`,
        done: "Done",
        geolocationUnsupported: "Geolocation not supported",
        fetchingLocation: "Fetching location",
        locationFetched: "Location fetched",
        locationFetchFailed: "Could not fetch location",
        setToCurrentLocation: "Set to current location",
        pasteCoordinates: "Paste coordinates from clipboard",
        copyCoordinates: "Copy coordinates to clipboard",
    },
    placePicker: {
        polygonSelected: "Polygon selected",
        hidingBounds: "Hiding bounds",
        includedLocation: "Included location",
        excludedLocation: "Excluded location",
        addAnotherLocation: "Please add another location in addition mode.",
        searchPlace: "Search place...",
        loading: "Loading...",
        /** Shown after the "Photon" link. */
        photonDown:
            "is down. Please draw a polygon instead at the bottom left of the map.",
        noLocationsFound: "No locations found.",
        clearQuestionsAndCache: "Clear Questions & Cache",
        reusePresetLocations: "Reuse Preset Locations",
    },
    ui: {
        toggleSidebar: "Toggle Sidebar",
        multiSelect: {
            placeholder: "Select options",
            more: (count: number) => `+ ${count} more`,
            search: "Search...",
            noResults: "No results found.",
            selectAll: "(Select All)",
            clear: "Clear",
            close: "Close",
        },
    },
};

export default map;
