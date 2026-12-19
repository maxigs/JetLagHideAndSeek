const api = {
    /** Display names for OSM location types (see `prettifyLocation`). */
    locations: {
        singular: {
            aquarium: "Aquarium",
            hospital: "Hospital",
            peak: "Mountain",
            museum: "Museum",
            theme_park: "Theme Park",
            zoo: "Zoo",
            cinema: "Cinema",
            library: "Library",
            golf_course: "Golf Course",
            consulate: "Foreign Consulate",
            park: "Park",
        } as Record<string, string>,
        plural: {
            aquarium: "Aquariums",
            hospital: "Hospitals",
            peak: "Mountains",
            museum: "Museums",
            theme_park: "Theme Parks",
            zoo: "Zoos",
            cinema: "Cinemas",
            library: "Libraries",
            golf_course: "Golf Courses",
            consulate: "Foreign Consulates",
            park: "Parks",
        } as Record<string, string>,
    },
    overpass: {
        loadFailed: (reason: string) =>
            `Could not load data from Overpass (${reason}). Try again later or choose another Overpass API host in the options.`,
        loadingMapData: "Loading map data...",
        determiningTentacleLocations: "Determining tentacle locations...",
        determiningMatchingZone: "Determining matching zone...",
        fetchingCoastline: "Fetching coastline data...",
        findingTrainLine: "Finding train line...",
        findingTrainLines: "Finding train lines...",
        findingMcDonalds: "Finding McDonald's...",
        findingSevenElevens: "Finding 7-Elevens...",
        findingMatchingLocations: "Finding matching locations...",
    },
    questions: {
        findingAirports: "Finding airports...",
        findingCities: "Finding cities...",
        findingHighSpeedLines: "Finding high-speed lines...",
        findingTrainStations:
            "Finding train stations. This may take a while. Do not press any buttons while this is processing. Don't worry, it will be cached.",
        /** `places` is the plural display name, e.g. "Theme Parks". */
        findingPlaces: (places: string) => `Finding ${places.toLowerCase()}...`,
        errorFindingPlaces: (places: string) =>
            `Error finding ${places.toLowerCase()}. Please enable hiding zone mode and switch to the Large Game variation of this question.`,
        tooManyPlaces: (places: string, count: number) =>
            `Too many ${places.toLowerCase()} found (${count}). Please enable hiding zone mode and switch to the Large Game variation of this question.`,
        findingZonesSameLetter: (letter: string) =>
            `Finding zones that start with the same letter (${letter})...`,
        noBoundaryForZone: "No boundary found for this zone",
        noEnglishName: "No English name found for this zone",
        noAdminBoundary: "No admin boundary found at this location",
    },
    importers: {
        csvParseError: (message: string) => `CSV parse error: ${message}`,
        csvMissingLat: "CSV missing required 'lat' or 'latitude' column",
        csvMissingLng:
            "CSV missing required 'lng', 'lon', 'long', or 'longitude' column",
        csvMissingName:
            "CSV missing required 'name', 'title', 'station', or 'label' column",
    },
};

export default api;
