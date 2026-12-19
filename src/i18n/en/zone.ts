const zone = {
    zoneSidebar: {
        title: "Hiding Zone",
        displayHidingZones: "Display hiding zones?",
        performanceWarning:
            "Warning: This feature can drastically slow down your device.",
        useCustomStationList: "Use custom station list?",
        mergeDuplicatedStations: "Merge duplicated stations?",
        importFromUrlLabel:
            "Import stations from URL (CSV, GeoJSON, KML). This must be a raw file link.",
        importButton: "Import",
        includeDefaultStations: "Include default stations with custom list?",
        customStationsImported: (count: number) =>
            `${count} custom station${count === 1 ? "" : "s"} imported`,
        clearImported: "Clear Imported",
        selectAllowedPlaces: "Select allowed places",
        placeTypes: {
            railwayStations: "Railway Stations",
            railwayHalts: "Railway Halts",
            railwayStops: "Railway Stops",
            tramStops: "Tram Stops",
            busStops: "Bus Stops",
            ferryTerminals: "Ferry Terminals",
            ferryPlatforms: "Ferry Platforms (public transport)",
            funicularStations: "Funicular Stations",
            aerialwayStations: "Aerialway Stations",
            railwayStationsExcludingSubways:
                "Railway Stations Excluding Subways",
            subwayStations: "Subway Stations",
            lightRailStations: "Light Rail Stations",
            lightRailHalts: "Light Rail Halts",
        },
        hidingZoneRadius: "Hiding Zone Radius",
        noDisplay: "No Display",
        allStations: "All Stations",
        allZones: "All Zones",
        noOverlap: "No Overlap",
        current: "Current:",
        clearDisabled: "Clear Disabled",
        disableAll: "Disable All",
        searchPlaceholder: "Search for a hiding zone...",
        noHidingZonesFound: "No hiding zones found.",
        view: "View",
        noNameFound: "No Name Found",
        toasts: {
            selectPlaceType: "At least one place type must be selected",
            findingStations:
                "Finding stations. This may take a while. Do not press any buttons while this is processing. Don't worry, it will be cached.",
            sameTrainLineCustomOnly:
                "'Same train line' isn't supported with custom-only station lists; skipping this filter.",
            noOsmId:
                "Nearest station has no OSM id; skipping 'same train line' filter.",
            noTrainLineFound: (station: string | undefined) =>
                `No train line found for ${station}`,
            noEnglishName: "No English name found",
            initializationError:
                "An error occurred during hiding zone initialization",
            selectionError: "An error occurred during hiding zone selection",
            invalidHidingZone: "Invalid hiding zone selected",
            noStationsInUrl: "No stations found in provided URL",
            importedStations: (count: number) => `Imported ${count} stations`,
            importFromUrlFailed: (message: string) =>
                `Failed to import from URL: ${message}`,
            noStationsInFiles: "No stations found in uploaded files",
            importFilesFailed: (message: string) =>
                `Failed to import files: ${message}`,
            findingMatchingLocations:
                "Finding matching locations to hiding zone...",
            hiderCannotBeHere:
                "The hider cannot be in this hiding zone. This wasn't eliminated on the sidebar as its absence was caused by multiple criteria.",
        },
    },
};

export default zone;
